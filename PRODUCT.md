# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users: businesses commissioning a website or web app (confirmed in init). They arrive with a project in mind — an information site, an online store, or a custom web or desktop system — and need a quotation plus a delivery partner they can hold to account.

No secondary audience segment was confirmed in init. The existing site describes work with local businesses and international brands but does not define those audiences further.

## Product Purpose

MyDevHouse HQ is an independent development studio based in the Philippines that designs and builds websites and application software. The site turns a qualified inquiry into a project: it explains what the team does, shows named work and people, and routes the visitor to the official contact form. Success is a project request the team can quote within 2–3 days.

## Positioning

A named, accountable in-house team with over 10 years of experience — not a faceless agency and not an anonymous freelancer marketplace. The differentiator confirmed in init is 10+ years across a nine-person in-house team. The existing site reinforces it with real names, roles and photos, a five-step delivery process and weekly progress reports.

## Operating Context

- Inquiry: the contact form posts to `https://mydevhouse.dev/contact/` (confirmed product truth — keep this endpoint).
- Quotation within 2–3 days; proposal on approval; 30% down payment on signing.
- Development: weekly progress reports; 30% of the original quote due at completion.
- QA: a working prototype for feedback, bugs and minor changes; internal testing for critical issues.
- Deployment: remaining 40% before go-live; source handed over in a private Git/SVN repository with a manual.
- Maintenance: one month free; further issues or features quoted separately.
- Studio context: Philippines-based team working with local and international clients (existing site copy, not independently verified).

## Capabilities and Constraints

Capability areas documented on the existing site: web development (CMS and e-commerce), custom web applications, platform-specific and desktop systems development, QA & testing, and maintenance & support. Team skills named there include WordPress, WooCommerce, PHP/MySQL, Angular/Node, VueJS, C#, Unity 3D, Azure, Git and Figma.

Constraints:

- Static site: `index.html`, `styles.css`, `script.js`, `assets/img/`; no build step or package manifest.
- Submissions must keep going to the official endpoint `https://mydevhouse.dev/contact/`; the front-end validates fields before submit.
- Preserve as confirmed product truth: team names, roles and photos; named client projects and attributed testimonials; the contact endpoint; and the figures 10+ years, 22 selected projects, 9 specialists.
- Starting prices in current copy (₱50,000/$600 basic information site; ₱80,000/$1,600 e-commerce; ₱150,000/$3,000 custom web application) were **not** confirmed as durable product truth in init — verify before reusing them in any new surface. Do not invent replacement prices.
- No independent verification exists for testimonials, prices, client list or statistics beyond the site's own copy. Treat them as evidence on hand, not audited claims.

## Brand Commitments

The site names the studio MyDevHouse HQ and writes the wordmark as "mydevhouse." with a logo mark at `assets/img/logo.svg`. No further brand commitment (official voice guide, colour, typography or approved tagline) was confirmed in init; taglines in current copy are recorded under Evidence on Hand, not as binding identity rules.

## Evidence on Hand

- `index.html`: full site copy — hero, about, services with starting prices, 22 named portfolio projects, five-step process, nine named team members with roles, six attributed testimonials, and the contact form.
- `assets/img/`: `logo.svg`; team photos for Czar, Rotsen, Glenn, Emmanuel, Paul, Isaiah, Xavier, Mikel Ray and Reggie; 22 project images.
- Testimonials are attributed (Jan Evan Dominic La Rosa / Cyberwrath Internet Marketing Founder, Tim Marrow / 4Ward Loop, and four Upwork clients), but their provenance was not independently checked.
- Typed headline phrases in the existing site: "We Design and Develop", "We Love Challenges", "We Design Interfaces", "We Bring Code To Life"; footer tagline "We Design and Develop · We Love Challenges".
- No customer interviews, analytics, case studies, design guide or press coverage were provided. Do not fabricate them.

## Product Principles

1. Show the people. Names, roles and faces are the strongest proof of accountability; never replace them with stock people or anonymous copy.
2. Make delivery legible. The five stages, weekly reports and 30/30/40 payment plan are part of the offer, not back-office detail; state them plainly before asking for contact.
3. Prove with real work. Use the named projects and attributed testimonials that exist; no invented clients, quotes or outcomes.
4. Keep one clear path to contact. The official form is the conversion point; every surface should make the next step unambiguous and keep the live endpoint intact.
5. Preserve the numbers already earned. Ten-plus years, 22 selected projects and nine specialists are confirmed facts — don't inflate them, and don't quietly drop them.

## Accessibility & Inclusion

No formal accessibility standard was established in init. The existing implementation already includes a skip link, labelled form fields with live error messages, `aria-live` status text, keyboard-operable controls and reduced-motion handling; preserve these affordances in any future surface.
