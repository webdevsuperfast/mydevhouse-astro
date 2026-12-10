# Repository Guidelines

## Project Overview

MyDevHouse HQ is a static marketing site for an independent development studio in the Philippines. It converts qualified inquiries into project briefs the team can quote in 2–3 days (`PRODUCT.md`). Audience: businesses commissioning a website, web app, store, or custom system.

The site is built with **Astro** (static output) and keeps a flat, square "studio dossier" design: archive paper, 1px graphite rules, stamp red only for actions, indices and seals. Portfolio, team and testimonials come from headless WordPress at build time; hero, about, services and process are static content.

`PRODUCT.md` was written for the predecessor static site, so its *product* facts are authoritative but its *technical* claims ("no build step") are stale. `DESIGN.md` is the design authority.

## Architecture & Data Flow

```
WordPress (WPGraphQL) ──build time──▶ src/lib/wordpress.ts
                                        ├─ queries/portfolio.ts
                                        ├─ queries/team.ts
                                        └─ queries/testimonials.ts
                                             │
src/pages/index.astro ── imports components ──┴─▶ static dist/index.html
                                                        │
Browser: nav.ts, work-filter.ts, contact-form.ts ────────┘
contact-form.ts ──JSON──▶ Cloudflare Worker ──▶ Contact Form 7
```

- One route: `src/pages/index.astro` fetches all three data sets with `Promise.all` and composes the sections inside `src/layouts/BaseLayout.astro`.
- `src/lib/wordpress.ts` posts GraphQL queries to `WP_GRAPHQL_URL` (default `https://cdn.mydevhouse.dev/graphql`) with 4 attempts and linear backoff (2000 ms × attempt). It throws on non-JSON responses, GraphQL errors, or missing `data`. When `WP_GRAPHQL_USERNAME` and `WP_GRAPHQL_APP_PASSWORD` are set it sends HTTP Basic auth (WordPress Application Password); authentication errors are not retried.
- All WordPress access is at **build time**; there is no runtime WordPress dependency and no client-side data fetching.
- `src/components/*.astro` render each section. `Work.astro`/`WorkCard.astro` handle the portfolio filter and index toggle; `Team.astro` and `Testimonials.astro` render the WordPress collections.
- `src/scripts/*.ts` are plain TypeScript modules imported inside component `<script>` tags and bundled by Astro (currently inlined into `dist/index.html`): mobile nav, portfolio filtering, contact-form validation/submission. No framework, no `client:*` hydration.
- `src/styles/global.css` imports 16 CSS modules in page order; `src/styles/responsive.css` is last so it wins.
- `worker/` is a Cloudflare Worker that validates the brief, applies an origin allowlist, a 20 KB body cap and a honeypot, then forwards to Contact Form 7.

### WordPress data model (as observed; introspection is blocked)

Endpoint: `POST https://cdn.mydevhouse.dev/graphql`. `cdn.mydevhouse.dev` is the WordPress origin; `https://mydevhouse.dev` is the public front end.

| Type | Query | Count | Fields available |
|---|---|---|---|
| `Portfolio` | `allPortfolio(first: 100)` | 22 | `id title slug date content featuredImage departments` |
| `TeamMember` | `teamMembers(first: 100)` | 8 | `id title slug date excerpt content featuredImage departments` |
| `Testimonial` | `testimonials(first: 100)` | 7 | `id title slug date content featuredImage` |

- There is **no** role, skills, position or category field on team members; role and skill tags are derived from `departments`.
- Portfolio has no excerpt or category taxonomy; departments drive the filter buttons.
- Testimonials have no author/role/company field: `title` is the author name and `content` is the quote.
- Department terms include `web-development`, `application-development`, `mobile-development`, `uncategorized`.
- `WPImageNode` in `src/lib/types.ts` models `sourceUrl`, `altText`, an optional `thumbnail` (portfolio size), and optional `mediaDetails`.

## Key Directories

| Path | Purpose |
|---|---|
| `src/pages/` | Astro routes (`index.astro` only) |
| `src/components/` | Section and reusable Astro components (`SectionHead`, `WorkCard`, `IconArrow`, …) |
| `src/layouts/` | `BaseLayout.astro` (head, fonts, global CSS, header/footer) |
| `src/lib/` | GraphQL client, shared types, per-collection queries in `src/lib/queries/` |
| `src/config/site.ts` | Site metadata, nav/footer links, department labels, featured team member and portfolio titles |
| `src/scripts/` | Client-side TypeScript modules |
| `src/styles/` | Tokens, base, per-section CSS, motion, responsive overrides |
| `public/assets/img/` | `logo.svg` (used by header/layout) plus 22 project and 9 team images retained from the pre-Astro site; WordPress now supplies portfolio/team imagery |
| `worker/` | Cloudflare Worker (`src/index.ts`), `wrangler.toml`, `README.md` |
| `.agents/`, `.codex/`, `.omp/`, `.impeccable/` | Assistant/design tooling and generated artifacts; gitignored, not site source |

## Development Commands

Requires Node (developed on v26) and npm. No engines field pins the version.

```bash
npm install
cp .env.example .env        # WP_GRAPHQL_URL, PUBLIC_CONTACT_WORKER_URL (+ optional WPGraphQL auth)
npm run dev                # Astro dev server, http://localhost:4321
npm run check              # astro check (TypeScript + Astro diagnostics)
npm run build              # astro check && astro build → dist/ (fetches WordPress)
npm run preview            # serve the built site
npm run worker:dev         # wrangler dev --config worker/wrangler.toml (http://localhost:8787)
npm run worker:deploy      # wrangler deploy --config worker/wrangler.toml
```

`npm run build` needs network access to the WordPress GraphQL endpoint. `worker:deploy` needs Cloudflare credentials (none committed).

## Code Conventions & Common Patterns

**Astro components**
- Frontmatter TypeScript inside `---` fences, then markup.
- Inputs: a local `interface Props` plus `const { … } = Astro.props;`.
- Static content lives in component constants (packages, process steps); WordPress content comes from `src/lib/queries/*` via `index.astro`.
- Use `Fragment set:html={...}` only for trusted WordPress HTML.
- `class:list` for conditional classes, e.g. `class:list={['work-card', { 'is-featured': featured }]}`. Components are PascalCase.

**HTML/CSS**
- Semantic kebab-case component classes (`.work-card`, `.package-head`); state classes prefixed `is-` (`.is-active`, `.is-open`, `.is-invalid`, `.is-featured-only`, `.is-lead`, `.is-empty`). No BEM `__`, no utilities.
- Keep section ids (`#home #about #work #services #process #team #testimonials #contact`) and JS hook ids (`#siteHeader`, `#siteNav`, `#navToggle`, `#workGrid`, `#workStatus`, `#indexToggle`, `#projectForm`, `#formStatus`, `#year`); data attributes include `data-filter`, `data-category`, `data-endpoint`.
- **Desktop-first** CSS: base rules, then descending `@media (max-width: 1180 | 980 | 700 | 460px)` only in `src/styles/responsive.css`. The 980px nav breakpoint is duplicated in `src/scripts/nav.ts`.
- Tokens live in `src/styles/tokens.css` (`--paper --ink --rule --stamp --max --gutter --header-h --ease --display --body --mono`). New tokens must be mirrored in `DESIGN.md` and `.impeccable/design.json`.
- Flat, square, ruled design: `border-radius: 0`, 1px rules, ruled grids via `gap: 1px; background: var(--rule)`, no shadows/gradients/pills. Stamp red only for actions, indices, seals.
- Fluid sizing with `clamp()`; grids use `minmax(0, 1fr)`. Canvas: `padding-inline: max(var(--gutter), calc((100% - var(--max)) / 2))`.
- Type: Archivo 800 for display with negative tracking; IBM Plex Mono ≥11px uppercase for labels/indices only; prose capped at 68ch.
- Preserve `:focus-visible`, `.sr-only`, `.skip-link`, `prefers-reduced-motion`, and the existing ARIA patterns (`aria-expanded`, `aria-pressed`, `aria-controls`, `aria-live`, `aria-invalid`).

**TypeScript**
- `tsconfig.json` extends `astro/tsconfigs/strict`; the `worker/` directory is **excluded**, so `astro check` does not type-check the Worker.
- Single quotes, semicolons, 2-space indent, trailing commas, `const`, arrow functions.
- Explicit DOM generics: `document.querySelectorAll<HTMLElement>('.work-card')`; cast form elements (`as HTMLFormElement | null`).
- Client scripts run after the DOM exists (bundled at end of body) but still guard nullable elements.
- Error handling: the GraphQL client throws and fails the build; the Worker maps failures to HTTP status codes (400/403/405/413/422/502).

**Data conventions**
- `src/config/site.ts`: `featuredPortfolioTitles` and `featuredTeamMemberTitle` must match WordPress post titles exactly; `departmentLabels` must cover every department slug or the filter falls back to the raw slug.
- Work filter counts/status text are computed from the rendered cards; do not hard-code counts.
- Contact form fields use `name` attributes and matching `#error<Capitalized>` elements; keep `novalidate` and the honeypot `_gotcha`.

## Important Files

- `src/pages/index.astro` — page composition and data fetching.
- `src/lib/wordpress.ts` — GraphQL client, retries, error handling.
- `src/lib/queries/{portfolio,team,testimonials}.ts` — exact fields requested from WordPress.
- `src/lib/types.ts` / `src/env.d.ts` — GraphQL shapes; environment variable declarations.
- `src/config/site.ts` — site metadata and WordPress-to-UI mappings.
- `src/layouts/BaseLayout.astro` — document head, fonts, global styles, header/footer.
- `src/styles/global.css`, `src/styles/tokens.css`, `src/styles/responsive.css` — style entry, tokens, breakpoints.
- `src/scripts/{nav,work-filter,contact-form}.ts` — all client behavior.
- `worker/src/index.ts`, `worker/wrangler.toml`, `worker/README.md` — contact endpoint and configuration.
- `.env.example` / `.env` (gitignored) — `WP_GRAPHQL_URL`, `WP_GRAPHQL_USERNAME`, `WP_GRAPHQL_APP_PASSWORD`, `PUBLIC_CONTACT_WORKER_URL`.
- `DESIGN.md` / `PRODUCT.md` / `AGENTS.md`.
- `README.md` — project overview, setup, commands, structure, deployment.

## Runtime/Tooling Preferences

- Node + npm (`package-lock.json`, lockfile v3); ESM (`"type": "module"`).
- Astro 7 with `output: 'static'`, `site: 'https://mydevhouse.dev'`, `trailingSlash: 'ignore'` (`astro.config.mjs`). Dev dependencies: `@astrojs/check`, `typescript`, `wrangler`.
- No UI framework, no CSS preprocessor, no client data library. Client JS is plain TypeScript bundled by Astro.
- Cloudflare Worker deployed with Wrangler (`worker/wrangler.toml`: `mydevhouse-contact`, compatibility date `2026-12-09`, observability on).
- Optional Worker secret `CF7_SHARED_SECRET` is sent to Contact Form 7 as `X-MDH-Contact-Token`, for CDN/WAF allow rules.
- External resources: Google Fonts (Archivo, IBM Plex Mono) and the WordPress origin.
- Environment: `WP_GRAPHQL_URL`, `WP_GRAPHQL_USERNAME` and `WP_GRAPHQL_APP_PASSWORD` are build-time/server-side; `PUBLIC_CONTACT_WORKER_URL` is exposed to the client. When it is empty, the form shows an inline error instead of submitting; there is no native fallback.

## Testing & QA

There is **no** test runner, linter, formatter, or CI. The quality gate is:

```bash
npm run check   # must report 0 errors
npm run build   # must generate dist/index.html with WordPress content
```

Manually verify in a browser at 1180/980/700/460px: nav toggle, portfolio filter and index toggle, form validation, and the Worker submission path.

Worker smoke test:

```bash
npm run worker:dev
curl -X POST http://localhost:8787 \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","email":"test@example.com","subject":"Hi","message":"A project message."}'
```

Contact Form 7 caveat: its REST route is `contact-forms/(?P<id>\d+)/feedback`, so it needs a numeric form ID. `worker/wrangler.toml` currently sets `CF7_FORM_ID = "15"` and an empty `CF7_FORM_NUMERIC_ID`; set the latter if the feedback route returns 404.

Prior visual references live in `.impeccable/shots/` and `.impeccable/review/`.
