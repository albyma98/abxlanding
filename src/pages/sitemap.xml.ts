import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isTalkPublished, talkPath } from '../lib/talks';

export const GET: APIRoute = async ({ site }) => {
  const episodes = await getCollection('talks', ({ data }) => isTalkPublished(data));
  const paths = ['/', '/privacy', '/cookie', '/talks', '/talks/partecipa', '/chi-sono'];
  const episodePaths = episodes.map(({ id }) => talkPath(id)).sort();
  const entries = [...paths, ...episodePaths]
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
