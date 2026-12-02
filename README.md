# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Pubblicare un episodio di ABX Talks

1. Crea `src/content/talks/nome-episodio.md` con un nome in minuscolo e trattini. Il nome diventa lo slug. `partecipa` è riservato. Salva la copertina nella stessa cartella o sotto `src/assets/`.
2. Nel frontmatter compila `titolo`, `descrizione`, `ospite`, `ruolo`, `organizzazione`, `urlOrganizzazione` (HTTPS), `sport`, `data` (stringa tra virgolette in formato `AAAA-MM-GG`), `durataMinuti`, `citazione`, `puntiChiave` (lista da 3 a 5), `immagine` (percorso relativo al Markdown) e `testoAlternativo`. Aggiungi almeno uno tra `instagram`, `linkedin` e `youtube` per la pubblicazione. Carica una copertina locale, idealmente da 1200 × 630 px.
3. Usa `stato: bozza` e `consensoOspite: false` mentre lavori. Con `npm run dev`, puoi aprire direttamente `/talks/nome-episodio`. Dopo la revisione e il consenso dell’ospite, imposta `stato: pubblicato` e `consensoOspite: true` ed esegui `npm run build`.
