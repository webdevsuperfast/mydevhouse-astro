# Repository Guidelines

## Project Overview

MyDevHouse HQ is a static marketing site for an independent development studio in the Philippines. It converts qualified inquiries into project briefs the team can quote in 2–3 days. Audience: businesses commissioning a website, web app, store, or custom system (`PRODUCT.md`).

The site is built with **Astro** (static output) and keeps the original flat, square "studio dossier" design. Portfolio, team and testimonials are pulled from headless WordPress at build time; hero, about, services and process are static content.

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

- `src/pages/index.astro` fetches all three data sets with `Promise.all` and composes the page.
- `src/lib/wordpress.ts` posts GraphQL queries to `WP_GRAPHQL_URL` (default `https://cdn.mydevhouse.dev/graphql`) with 4 attempts and linear backoff. All WordPress access happens at **build time**; there is no runtime WordPress dependency.
- `src/components/*.astro` render each page section. `Work.astro` / `WorkCard.astro` handle the portfolio filter and index toggle; `Team.astro` and `Testimonials.astro` render the WordPress collections.
- `src/scripts/*.ts` are small client modules bundled by Astro (currently inlined into `dist/index.html`): mobile nav, portfolio filtering, contact-form validation/submission.
- `src/styles/global.css` imports 16 CSS modules in page order. `DESIGN.md` is the design authority; tokens also exist in `.impeccable/design.json`.
- `worker/` is a Cloudflare Worker that accepts the brief and forwards it to Contact Form 7.

### WordPress data model (as discovered; introspection is blocked)

Endpoint: `POST https://cdn.mydevhouse.dev/graphql`. cdn.mydevhouse.dev is the WordPress origin; `https://mydevhouse.dev` is the public front end.

| Type | Query | Count | Fields available |
|---|---|---|---|
| `Portfolio` | `allPortfolio(first: 100)` | 22 | `id title slug date content featuredImage departments` |
| `TeamMember` | `teamMembers(first: 100)` | 8 | `id title slug date excerpt content featuredImage departments` |
| `Testimonial` | `testimonials(first: 100)` | 7 | `id title slug date content featuredImage` |

- There is **no** role, skills, position or category field on team members; role and skill tags are derived from `departments`.
- Portfolio has no excerpt or category taxonomy; departments drive the filter buttons.
- Testimonials have no author/role/company field: `title` is the author name and `content` is the quote.
- Department terms include `web-development`, `application-development`, `mobile-development`, `uncategorized`.

## Key Directories

| Path | Purpose |
|---|---|
| `src/pages/` | Astro routes (`index.astro`) |
| `src/components/` | Section and UI components |
| `src/layouts/` | `BaseLayout.astro` (head, fonts, global CSS, header/footer) |
| `src/lib/` | GraphQL client, shared types, per-collection queries |
| `src/config/site.ts` | Site metadata, nav links, department labels, featured portfolio titles |
| `src/scripts/` | Client-side TypeScript modules |
| `src/styles/` | CSS split by the original section banners |
| `public/assets/img/` | Logo, 9 team photos, 22 project images (served at `/assets/img/...`) |
| `worker/` | Cloudflare Worker + `wrangler.toml` |
| `.agents/`, `.codex/`, `.omp/`, `.impeccable/` | Assistant/design tooling and generated review artifacts; not site source |
| `PRODUCT.md`, `DESIGN.md` | Product truth and design system |

## Development Commands

Requires Node (developed on v26) and npm.

```bash
npm install
cp .env.example .env      # WP_GRAPHQL_URL, PUBLIC_CONTACT_WORKER_URL
npm run dev              # Astro dev server, http://localhost:4321
npm run build            # static build to dist/ (fetches WordPress)
npm run preview          # serve the built site
npm run check            # astro check (TypeScript + Astro diagnostics)
npm run worker:dev       # wrangler dev on http://localhost:8787
npm run worker:deploy    # deploy the contact Worker
```

There is no test runner or linter beyond `astro check`. `npm run build` needs network access to the WordPress endpoint.

## Code Conventions & Common Patterns

**Astro components**
- Frontmatter TypeScript, `---` fences, `interface Props` + `Astro.props` for inputs.
- Static content lives in component constants (e.g. package and process arrays); WordPress content comes from `src/lib/queries/*`.
- Use `Fragment set:html={...}` only for trusted WordPress HTML.
- `class:list` for conditional classes; `Astro` components are PascalCase.

**HTML/CSS**
- Semantic kebab-case component classes (`.work-card`, `.package-head`), state classes prefixed `is-` (`.is-active`, `.is-open`, `.is-invalid`, `.is-featured-only`), button variants `.btn-stamp` / `.btn-ghost`. No BEM `__`, no utilities.
- Keep section ids (`#home #about #work #services #process #team #testimonials #contact`) and the JS-hook ids (`#siteNav`, `#navToggle`, `#workGrid`, `#workStatus`, `#indexToggle`, `#projectForm`, `#formStatus`, `#year`).
- **Desktop-first** CSS: base rules, then descending `@media (max-width: 1180 | 980 | 700 | 460px)` only in `src/styles/responsive.css`.
- Tokens in `src/styles/tokens.css` (`--paper --ink --rule --stamp --max --gutter --header-h --ease --display --body --mono`). New tokens must be mirrored in `DESIGN.md` and `.impeccable/design.json`.
- Flat, square, ruled design: `border-radius: 0`, 1px rules, ruled grids via `gap: 1px; background: var(--rule)`, no shadows/gradients/pills. Stamp red only for actions, indices, seals.
- Fluid sizing with `clamp()`; grids use `minmax(0, 1fr)`. Canvas: `padding-inline: max(var(--gutter), calc((100% - var(--max)) / 2))`.
- Type: Archivo 800 for display with negative tracking; IBM Plex Mono ≥11px uppercase for labels/indices only; prose capped at 68ch.
- Preserve `:focus-visible`, `.sr-only`, `.skip-link`, and `prefers-reduced-motion`.

**TypeScript**
- Strict-ish, explicit DOM generics (`querySelector<HTMLElement>`), `const`, arrow functions, single quotes, semicolons, 2-space indent.
- Client scripts assume the DOM exists (bundled at end of body); guard nullable elements.

**Data conventions**
- `src/config/site.ts`: `featuredPortfolioTitles` must match WordPress post titles exactly; `departmentLabels` must cover every department slug or the filter falls back to the raw slug.
- Work filter counts/status text are computed from the rendered cards; do not hard-code counts.
- Contact form fields use `name` attributes and matching `#error<Capitalized>` elements; keep `novalidate` and the honeypot `_gotcha`.

## Important Files

- `src/pages/index.astro` — page composition and data fetching.
- `src/lib/wordpress.ts` — GraphQL client, retries, error handling.
- `src/lib/queries/{portfolio,team,testimonials}.ts` — the exact fields requested from WordPress.
- `src/config/site.ts` — site metadata and WordPress-to-UI mappings.
- `src/layouts/BaseLayout.astro` — document head, fonts, global styles, header/footer.
- `src/styles/global.css` + `src/styles/tokens.css` + `src/styles/responsive.css` — style entry and design tokens.
- `src/scripts/{nav,work-filter,contact-form}.ts` — all client behavior.
- `worker/src/index.ts` and `worker/wrangler.toml` — contact endpoint and its configuration.
- `.env.example` / `.env` — `WP_GRAPHQL_URL`, `PUBLIC_CONTACT_WORKER_URL`.
- `DESIGN.md` / `PRODUCT.md` / `AGENTS.md`.

## Runtime/Tooling Preferences

- Node + npm; Astro 7 with `output: 'static'` and `site: 'https://mydevhouse.dev'` (`astro.config.mjs`).
- No UI framework, no CSS preprocessor, no client data library. Client JS is plain TypeScript bundled by Astro.
- Cloudflare Worker deployed with Wrangler (`worker/wrangler.toml`).
- External resources: Google Fonts (Archivo, IBM Plex Mono) and the WordPress origin.
- Environment: `WP_GRAPHQL_URL` is build-time/server-side; `PUBLIC_CONTACT_WORKER_URL` is exposed to the client (falls back to native POST to `https://mydevhouse.dev/contact/` when empty).

## Testing & QA

- No automated test suite. The quality gate is:
  ```bash
  npm run check   # must report 0 errors
  npm run build   # must generate dist/index.html with WordPress content
  ```
- Manually verify in a browser at 1180/980/700/460px: nav toggle, portfolio filter and index toggle, form validation, and the Worker submission path.
- Worker smoke test:
  ```bash
  npm run worker:dev
  curl -X POST http://localhost:8787 \
    -H 'Content-Type: application/json' \
    -d '{"name":"Test","email":"test@example.com","subject":"Hi","message":"A project message."}'
  ```
- Contact Form 7 caveat: its REST route is `contact-forms/(?P<id>\d+)/feedback`, so it needs a numeric form ID. `CF7_FORM_ID=c47674a` is the client-supplied reference; set `CF7_FORM_NUMERIC_ID` in `worker/wrangler.toml` if the feedback route returns 404.
- Prior visual references live in `.impeccable/shots/` and `.impeccable/review/`.
