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
contact-form.ts ──multipart/form-data──▶ Contact Form 7
```

- One route: `src/pages/index.astro` fetches all three data sets with `Promise.all` and composes the sections inside `src/layouts/BaseLayout.astro`.
- `src/lib/wordpress.ts` posts GraphQL queries to `WP_GRAPHQL_URL` (default `https://cdn.mydevhouse.dev/graphql`) with 4 attempts and linear backoff (2000 ms × attempt). It throws on non-JSON responses, GraphQL errors, or missing `data`. When `WP_GRAPHQL_USERNAME` and `WP_GRAPHQL_APP_PASSWORD` are set it sends HTTP Basic auth (WordPress Application Password); authentication errors are not retried.
- All WordPress content access is at **build time**; the contact form posts from the browser to Contact Form 7 at runtime. There is no runtime WordPress dependency and no client-side content fetching.
- `src/components/*.astro` render each section. `Work.astro`/`WorkCard.astro` handle the portfolio filter and index toggle; `Team.astro` and `Testimonials.astro` render the WordPress collections.
- `src/scripts/*.ts` are plain TypeScript modules imported inside component `<script>` tags and bundled by Astro (currently inlined into `dist/index.html`): mobile nav, portfolio filtering, contact-form validation/submission. No framework, no `client:*` hydration.
- `src/styles/global.css` imports 16 CSS modules in page order; `src/styles/responsive.css` is last so it wins.
- `src/components/ContactForm.astro` posts the brief directly to Contact Form 7's REST feedback endpoint; `src/scripts/contact-form.ts` validates, sends `FormData`, and surfaces CF7's JSON status and inline field errors. There is no contact Worker.

### WordPress data model (as observed; introspection is blocked)

Endpoint: `POST https://cdn.mydevhouse.dev/graphql`. `cdn.mydevhouse.dev` is the WordPress origin; `https://mydevhouse.dev` is the public front end.

| Type | Query | Count | Fields available |
|---|---|---|---|
| `Portfolio` | `allPortfolio(first: 100)` | 22 | `id title slug date content featuredImage departments` |
| `TeamMember` | `teamMembers(first: 100)` | 8 | `id title slug date excerpt content featuredImage memberInformation departments` |
| `Testimonial` | `testimonials(first: 100)` | 7 | `id title slug date content featuredImage` |

- Team members have a `memberInformation.position` field (e.g. "UI / UX Designer") used as the role line, falling back to the primary `departments` term; remaining departments become skill tags.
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
| `src/config/site.ts` | Site metadata, nav/footer links, department labels, featured team member and testimonial slugs, featured portfolio titles |
| `src/scripts/` | Client-side TypeScript modules |
| `src/styles/` | Tokens, base, per-section CSS, motion, responsive overrides |
| `public/assets/img/` | `logo.svg` (used by header/layout) plus 22 project and 9 team images retained from the pre-Astro site; WordPress now supplies portfolio/team imagery |
| `.agents/`, `.codex/`, `.omp/`, `.impeccable/` | Assistant/design tooling and generated artifacts; gitignored, not site source |

## Development Commands

Requires Node (developed on v26) and npm. No engines field pins the version.

```bash
npm install
cp .env.example .env        # WP_GRAPHQL_URL (+ optional WPGraphQL auth)
npm run dev                # Astro dev server, http://localhost:4321
npm run check              # astro check (TypeScript + Astro diagnostics)
npm run build              # astro check && astro build → dist/ (fetches WordPress)
npm run preview            # serve the built site
```

`npm run build` needs network access to the WordPress GraphQL endpoint.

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
- `tsconfig.json` extends `astro/tsconfigs/strict`.
- Single quotes, semicolons, 2-space indent, trailing commas, `const`, arrow functions.
- Explicit DOM generics: `document.querySelectorAll<HTMLElement>('.work-card')`; cast form elements (`as HTMLFormElement | null`).
- Client scripts run after the DOM exists (bundled at end of body) but still guard nullable elements.
- Error handling: the GraphQL client throws and fails the build; the contact form shows CF7's status message and inline `invalid_fields` errors.

**Data conventions**
- `src/config/site.ts`: `featuredPortfolioTitles` must match WordPress post titles exactly, `featuredTeamMemberSlug` must match a team member slug and `featuredTestimonialSlug` a testimonial slug; `departmentLabels` must cover every department slug or the filter falls back to the raw slug.
- Work filter counts/status text are computed from the rendered cards; do not hard-code counts.
- Contact form inputs use CF7 field names (`fname`, `email`, `service`, `website`, `subject`, `message`) with matching `#error<Capitalized>` elements; keep `novalidate`, `_wpcf7`, `_wpcf7_unit_tag`, and honeypot `_gotcha`.

## Important Files

- `src/pages/index.astro` — page composition and data fetching.
- `src/lib/wordpress.ts` — GraphQL client, retries, error handling.
- `src/lib/queries/{portfolio,team,testimonials}.ts` — exact fields requested from WordPress.
- `src/lib/types.ts` / `src/env.d.ts` — GraphQL shapes; environment variable declarations.
- `src/config/site.ts` — site metadata and WordPress-to-UI mappings.
- `src/layouts/BaseLayout.astro` — document head, fonts, global styles, header/footer.
- `src/styles/global.css`, `src/styles/tokens.css`, `src/styles/responsive.css` — style entry, tokens, breakpoints.
- `src/scripts/{nav,work-filter,contact-form}.ts` — all client behavior.
- `src/components/ContactForm.astro` / `src/scripts/contact-form.ts` — direct CF7 submission and status handling.
- `.env.example` / `.env` (gitignored) — `WP_GRAPHQL_URL`, `WP_GRAPHQL_USERNAME`, `WP_GRAPHQL_APP_PASSWORD`.
- `DESIGN.md` / `PRODUCT.md` / `AGENTS.md`.
- `README.md` — project overview, setup, commands, structure, deployment.

## Runtime/Tooling Preferences

- Node + npm (`package-lock.json`, lockfile v3); ESM (`"type": "module"`).
- Astro 7 with `output: 'static'`, `site: 'https://mydevhouse.dev'`, `trailingSlash: 'ignore'` (`astro.config.mjs`). Dev dependencies: `@astrojs/check`, `typescript`.
- No UI framework, no CSS preprocessor, no client data library. Client JS is plain TypeScript bundled by Astro.
- External resources: Google Fonts (Archivo, IBM Plex Mono) and the WordPress origin.
- Environment: `WP_GRAPHQL_URL`, `WP_GRAPHQL_USERNAME` and `WP_GRAPHQL_APP_PASSWORD` are build-time/server-side. The CF7 endpoint, form ID and unit tag are static constants in `src/components/ContactForm.astro`; no public env var is needed.

## Testing & QA

There is **no** test runner, linter, formatter, or CI. The quality gate is:

```bash
npm run check   # must report 0 errors
npm run build   # must generate dist/index.html with WordPress content
```

Manually verify in a browser at 1180 / 980 / 700 / 460 px: nav toggle, portfolio filter and index toggle, form validation, and the direct Contact Form 7 submission path.

CF7 smoke test that returns `validation_failed` without sending mail:

```bash
curl -X POST 'https://cdn.mydevhouse.dev/wp-json/contact-form-7/v1/contact-forms/15/feedback' \
  -F '_wpcf7=15' \
  -F '_wpcf7_unit_tag=c47674a' \
  -F 'fname=Mark' \
  -F 'email=hello@rotsenacob.com' \
  -F 'service=Application Development' \
  -F 'website=not a url' \
  -F 'subject=Test' \
  -F 'message=This is a test of Contact Form 7 validation.'
```

Contact Form 7 caveat: its REST route is `contact-forms/(?P<id>\d+)/feedback`, so the form ID must be numeric. `ContactForm.astro` uses form id `15`; its unit tag must match the live form, or CF7 rejects the submission.

Prior visual references live in `.impeccable/shots/` and `.impeccable/review/`.
