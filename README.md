# Ayoub Ait Lhaimer, portfolio

Live: https://aitlhaimerayoub.github.io/portfolio-Newton-Style/

React, TypeScript, Vite, Tailwind CSS and Motion.

## Run it

```
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Change the content

The words are in `src/i18n/` (`en.ts`, `fr.ts`, `ar.ts`, `ru.ts`), one file per language with the same shape.
Links, tools, dates and artworks are in `src/data/site.ts`. `?lang=fr` in the address opens the site in that language.

- `github`, `linkedin`, `instagram`: set to an address to show the link, or `null` to hide it.
- A project's `live` and `github`: set an address and the buttons appear on the project.
- Logo: `src/components/Logo.tsx`; its colours for each mode are under `.logo` in `src/index.css`.
- Dark mode colours: the `data-theme='dark'` block in `src/index.css`. Dark is the default.
- CV: edit `cv/cv-fr.html`, `cv-en.html` or `cv-ar.html`, open it in Chrome, print it to PDF (A4) and save it over
  `public/Ayoub-Ait-Lhaimer-CV-FR.pdf`, `-EN.pdf` or `-AR.pdf`.
- Site address for search engines and share cards: `.env`.

Colours and type sizes are at the top of `src/index.css`.

## Publish

Upload `dist/` to any static host, or push to a GitHub repository with Pages set to
"GitHub Actions"; `.github/workflows/deploy.yml` builds and publishes it.

## Artwork

The paintings are in the public domain and the sculpture photographs are CC0 or public domain. Titles and sources are
listed in the site footer. Fonts are under the SIL Open Font License (`src/fonts`).
