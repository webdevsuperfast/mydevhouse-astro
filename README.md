# MyDevHouse HQ

Marketing site for MyDevHouse HQ, an independent development studio in the Philippines. The site turns qualified inquiries into project briefs the team can quote in 2–3 days.

Built with [Astro](https://astro.build) as a fully static site. Portfolio, team and testimonial content is pulled from headless WordPress (WPGraphQL) at build time; the contact form posts multipart/form-data directly to Contact Form 7 from the browser.

Design is documented in [DESIGN.md](DESIGN.md) (the "Studio Dossier" system: archive paper, ruled tables, stamp red, square portraits). Product truth lives in [PRODUCT.md](PRODUCT.md), and contributor/assistant guidance in [AGENTS.md](AGENTS.md).

## Requirements

- Node.js (developed on v26)
- npm

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

The dev server runs at http://localhost:4321.

### Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `WP_GRAPHQL_URL` | Build time / server | WordPress GraphQL endpoint. Defaults to `https://cdn.mydevhouse.dev/graphql`. |
| `WP_GRAPHQL_USERNAME` | Build time / server | Optional WordPress username for an Application Password. |
| `WP_GRAPHQL_APP_PASSWORD` | Build time / server | Optional Application Password, sent as HTTP Basic auth to WPGraphQL. |

`.env` is gitignored; `.env.example` documents these variables.

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Astro dev server. |
| `npm run check` | Run `astro check` (TypeScript + Astro diagnostics). |
| `npm run build` | Type-check, then build the static site to `dist/`. Requires network access to WordPress. |
| `npm run preview` | Serve the built output. |

There is no test runner or linter; `npm run check` is the quality gate.

## Project structure

```
src/
  pages/index.astro        single route: fetches data, composes sections
  layouts/BaseLayout.astro document shell, fonts, global styles
  components/              section and UI components
  lib/                     GraphQL client, types, per-collection queries
  config/site.ts           site metadata and WordPress-to-UI mappings
  scripts/                 client behavior: nav, work filter, contact form
  styles/                  tokens, section CSS, motion, responsive overrides
public/assets/img/         logo and legacy pre-Astro imagery
```

All WordPress fetching happens at build time in `src/pages/index.astro`; the deployed site has no server-side WordPress dependency.

## Contact form

The brief form in `src/components/ContactForm.astro` posts directly to the Contact Form 7 REST feedback endpoint. `formId` and `unitTag` are static constants there and must match the WordPress form; CF7 validates the submission and returns JSON. `src/scripts/contact-form.ts` handles client validation, the `_gotcha` honeypot, inline CF7 field errors, and status messaging. No Worker or public environment variable is involved.

## Deployment

- **Site:** deploy the static `dist/` output (for example to Cloudflare Pages or any static host) after `npm run build`.

## Manual QA

Before shipping, check the site in a browser at 1180 / 980 / 700 / 460 px: navigation toggle, portfolio filter and index toggle, form validation, and the direct Contact Form 7 submission path. A CF7 smoke test that returns `validation_failed` without sending mail:

```bash
curl -X POST 'https://cdn.example.com/wp-json/contact-form-7/v1/contact-forms/${form_id}/feedback' \
  -F '_wpcf7=15' \
  -F '_wpcf7_unit_tag=${wpcf7_unit_tag}' \
  -F 'fname=Mark' \
  -F 'email=hello@example.com' \
  -F 'service=Application Development' \
  -F 'website=not a url' \
  -F 'subject=Test' \
  -F 'message=This is a test of Contact Form 7 validation.'
```
