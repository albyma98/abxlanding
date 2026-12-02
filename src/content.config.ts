import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { isTalkPublished } from './lib/talks';

const episodes = glob({
  base: './src/content/talks',
  pattern: '*.md',
  generateId: ({ entry }) => {
    const slug = entry.slice(0, -'.md'.length);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === 'partecipa') {
      throw new Error(`Nome file episodio non valido: ${entry}`);
    }
    return slug;
  },
});

const text = z.string().trim().min(1);
const httpsUrl = z.url({ protocol: /^https$/ });

const talks = defineCollection({
  loader: {
    name: 'talks',
    async load(context) {
      // The glob loader leaves cached entries in place when the last Markdown file is removed.
      context.store.clear();
      await episodes.load(context);

      // Remove unpublished entries before Astro writes the build's asset imports.
      if (!context.watcher) {
        for (const [id, entry] of context.store.entries()) {
          if (!isTalkPublished(entry.data)) context.store.delete(id);
        }
      }
    },
  },
  schema: ({ image }) => z.object({
    titolo: text,
    descrizione: text,
    ospite: text,
    ruolo: text,
    organizzazione: text,
    urlOrganizzazione: httpsUrl,
    sport: text,
    data: z.iso.date(),
    durataMinuti: z.number().int().positive(),
    instagram: z.url({ protocol: /^https$/, hostname: /^(?:www\.)?instagram\.com$/ }).optional(),
    linkedin: z.url({ protocol: /^https$/, hostname: /^(?:(?:www|it)\.)?linkedin\.com$/ }).optional(),
    youtube: z.url({ protocol: /^https$/, hostname: /^(?:(?:www|m)\.)?youtube\.com$|^youtu\.be$/ }).optional(),
    citazione: text,
    puntiChiave: z.array(text).min(3).max(5),
    immagine: image(),
    testoAlternativo: text,
    stato: z.enum(['bozza', 'pubblicato']),
    consensoOspite: z.boolean(),
  }).refine(
    (episode) => !isTalkPublished(episode) || Boolean(episode.instagram || episode.linkedin || episode.youtube),
    { message: 'Aggiungi almeno un link social per pubblicare l’episodio.' },
  ),
});

export const collections = { talks };
