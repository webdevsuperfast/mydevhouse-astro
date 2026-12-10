# MyDevHouse HQ

Marketing site for MyDevHouse HQ, an independent development studio in the Philippines. The site turns qualified inquiries into project briefs the team can quote in 2–3 days.

Built with [Astro](https://astro.build) as a fully static site. Portfolio, team and testimonial content is pulled from headless WordPress (WPGraphQL) at build time; the contact form posts to a small Cloudflare Worker that forwards to Contact Form 7.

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
| `PUBLIC_CONTACT_WORKER_URL` | Client (public) | Contact Worker URL, e.g. `http://localhost:8787`. Required for form submissions; when empty the form shows an inline error. |

`.env` is gitignored; `.env.example` documents these variables.

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Astro dev server. |
| `npm run check` | Run `astro check` (TypeScript + Astro diagnostics). |
| `npm run build` | Type-check, then build the static site to `dist/`. Requires network access to WordPress. |
| `npm run preview` | Serve the built output. |
| `npm run worker:dev` | Run the contact Worker locally with Wrangler (http://localhost:8787). |
| `npm run worker:deploy` | Deploy the Worker to Cloudflare. |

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
worker/                    Cloudflare Worker + Wrangler config
public/assets/img/         logo and legacy pre-Astro imagery
```

All WordPress fetching happens at build time in `src/pages/index.astro`; the deployed site has no server-side WordPress dependency.

## Contact Worker

The Worker in `worker/` accepts the brief, validates it, applies an origin allowlist, a 20 KB body limit and a honeypot, then forwards it to Contact Form 7. Configure it in `worker/wrangler.toml` and see [worker/README.md](worker/README.md) for details.

## Deployment

- **Site:** deploy the static `dist/` output (for example to Cloudflare Pages or any static host) after `npm run build`.
- **Worker:** `npm run worker:deploy` with Cloudflare credentials configured in Wrangler.

## Manual QA

Before shipping, check the site in a browser at 1180 / 980 / 700 / 460 px: navigation toggle, portfolio filter and index toggle, form validation, and the Worker submission path. A Worker smoke test:

```bash
npm run worker:dev
curl -X POST http://localhost:8787 \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","email":"test@example.com","subject":"Hi","message":"A project message."}'
```
