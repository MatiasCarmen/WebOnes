# WebOnes Apocalipsis v0.3.1 · Refinement

Static Spanish language company site for WebOnes. Astro generates the home page, service index, three service details, solutions, projects, about, contact and 404 routes. Page titles and canonical URLs are route specific; every route remains `noindex,nofollow`.

## Local development

Use Node.js 24.23.0 and npm 11.21.3. From the project root:

```sh
npm ci
npm run check
npm run build
npm test
npm run licenses
npm run preview
```

Preview opens on `http://127.0.0.1:4322/`. `npm run dev` starts the local development server.

## Browser verification

With the built site served on loopback, run `npm run qa`. The test expects Playwright and Chrome in the local test environment; set `PLAYWRIGHT_PATH`, `CHROME_PATH` and `SITE_ORIGIN` when they differ from defaults. It checks all public routes, both home CTAs, the power control and carousel, mobile menu keyboard use, contact flow, 404 and browser console errors. The JSON result is written to the ignored `evidencias/qa-corporate.json`.

## Public content

The service descriptions and solution examples come from the local validation candidate. The projects list is empty until a case has documented permission and evidence. Contact explains what to prepare and how a quote would proceed after the commercial channel is confirmed; the site does not accept or store requests. The header has an empty named slot reserved for a future client portal integration. No portal URL is emitted.

The supplied icon and Montserrat font are served locally with the font license. The Git based deployment switch remains disabled in `vercel.json`. The site has no form backend, database or tracking scripts.

[Architecture and provenance](docs/Arquitectura.md) · [Validation notes](docs/Validacion.md) · [Dependency licenses](docs/licencias.tsv)
