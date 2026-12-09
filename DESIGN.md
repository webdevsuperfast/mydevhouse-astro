---
name: MyDevHouse HQ
description: Studio dossier on archive stock — ruled ink, stamped red, contact-sheet plates.
colors:
  archive-paper: "#eef0ea"
  archive-paper-deep: "#e2e5dc"
  archive-paper-bright: "#f7f8f3"
  ink-black: "#14130f"
  ink-soft: "#423f36"
  ash-grey: "#5f5a4e"
  rule-graphite: "#c3c7bb"
  rule-soft: "#d5d9cd"
  stamp-red: "#c4381f"
  stamp-red-ink: "#e26045"
  ash-on-ink: "#a29a88"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.2rem, 8.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.06em"
rounded:
  square: "0px"
spacing:
  hairline: "1px"
  tight: "8px"
  control: "12px"
  gap: "24px"
  block: "48px"
  section: "clamp(64px, 7vw, 112px)"
  gutter: "clamp(18px, 4vw, 40px)"
components:
  button-primary:
    backgroundColor: "{colors.stamp-red}"
    textColor: "{colors.archive-paper-bright}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "0 20px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    border: "1px solid {colors.ink-black}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "0 20px"
    height: "48px"
  button-small:
    backgroundColor: "{colors.stamp-red}"
    textColor: "{colors.archive-paper-bright}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "0 16px"
    height: "40px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ash-grey}"
    border: "1px solid {colors.rule-graphite}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "0 12px"
    height: "36px"
  filter-chip-active:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.archive-paper}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "0 12px"
    height: "36px"
  record-panel:
    backgroundColor: "{colors.archive-paper-bright}"
    textColor: "{colors.ink-black}"
    border: "1px solid {colors.ink-black}"
    rounded: "{rounded.square}"
    padding: "0px"
  work-plate:
    backgroundColor: "{colors.archive-paper}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.square}"
    padding: "8px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    typography: "400 16px Archivo, sans-serif"
    rounded: "{rounded.square}"
    padding: "8px 0"
    height: "42px"
  stamp-mark:
    backgroundColor: "transparent"
    textColor: "{colors.stamp-red}"
    typography: "500 11px IBM Plex Mono, monospace"
    rounded: "{rounded.square}"
    padding: "14px"
    size: "150px"
---

# Design System: MyDevHouse HQ

## Overview

**Creative North Star: "The Studio Dossier"**

The site is a working project dossier for a nine-person development studio: archive paper, ruled tables, stamped red marks, and ink-black insert pages. It is precise and utilitarian in structure, direct in voice, and human in the people it keeps on the record. The page is read like a document you can trust, not a landing page assembled from cards.

Type carries the authority. Archivo runs expanded and heavy for display (`clamp(3.2rem, 8.2vw, 6rem)`, `-0.035em`), while IBM Plex Mono at `11px` or larger handles every index, label, counter and measurement. Nothing is decorative for its own sake: rules divide, stamps mark, plates show the work.

**Key Characteristics:**
- Archive stock, not warm cream: a cool gray-green paper ground with ink-black insert sections.
- One stamped signal: oxide red marks action, index and the studio seal.
- Ruled structure: 1px graphite seams and open tables instead of floating cards.
- People and plates: a nine-person contact strip, a full team directory, and a 22-project contact sheet.
- Square geometry: no radius, no pill, no soft shadow; the tilted stamp is the only departure.

## Colors

The palette is a printed document: cool archive stock, black ink, one oxide-red stamp.

### Primary

- **Stamp Red** (`colors.stamp-red`): the action signal — primary buttons, active filters, capability indices, process numbers, package kinds, the hero period and the rubber stamp. It is a mark, not a field.
- **Stamp Red Ink** (`colors.stamp-red-ink`): the same signal adjusted for ink-black sections, where it keeps `5.3:1` contrast.

### Neutral

- **Archive Paper** (`colors.archive-paper`): the page ground and the work-plate field.
- **Archive Paper Deep** (`colors.archive-paper-deep`): image wells and the middle payment segment.
- **Archive Paper Bright** (`colors.archive-paper-bright`): the record panel, the brief form and light text on stamped or ink surfaces.
- **Ink Black** (`colors.ink-black`): body text, dark insert sections, the footer and the active filter state.
- **Ink Soft** (`colors.ink-soft`): navigation at rest, hero lead, process prose and field labels.
- **Ash Grey** (`colors.ash-grey`): secondary copy, metadata, captions and placeholders; `5.98:1` on archive paper.
- **Rule Graphite** (`colors.rule-graphite`): 1px seams, table borders, chip borders and the work-grid ground.
- **Rule Soft** (`colors.rule-soft`): quieter dividers inside the archive stock.
- **Ash on Ink** (`colors.ash-on-ink`): secondary copy, quote attribution and footer metadata on ink-black inserts, at `6.65:1`.

**The One Stamp Rule.** Red marks action, index and the studio seal. Never fill a whole field with it, never put it on a heading, and never introduce a second accent.

**The Archive Stock Rule.** The ground stays cool file stock. Warm cream is a different world; ink sections are inserts in this one, not the default.

## Typography

**Display Font:** Archivo, with Helvetica Neue, Arial, sans-serif fallback
**Body Font:** Archivo, with system-ui, -apple-system, sans-serif fallback
**Label/Mono Font:** IBM Plex Mono, with ui-monospace, SFMono-Regular, Consolas, monospace fallback

**Character:** Archivo is a workhorse grotesque with an expanded display cut; at `112%` width and weight `800` it reads like stamped official lettering. IBM Plex Mono supplies the record-keeping voice — indices, counters, stamps and form metadata. There is no serif and no script: this is a technical document made by people, not a magazine.

### Hierarchy

- **Display** (800, `clamp(3.2rem, 8.2vw, 6rem)`, `0.9`, `-0.035em`): the hero statement only.
- **Headline** (800, `clamp(2.4rem, 5vw, 4.4rem)`, `0.94`, `-0.035em`): section titles.
- **Title** (800, `1.3rem`, `1.05`, `-0.02rem`): process steps and capability names.
- **Body** (400, `16px`, `1.6`): prose, capped at `68ch`.
- **Body Small** (400, `14px`, `1.55`): capability and process detail.
- **Label** (500, `11px`, `0.06em`, uppercase): navigation, indices, counters, stamps, form labels and metadata.

**The Tight Type Rule.** Display type gets negative tracking and a tight line box; small type gets positive tracking and uppercase. Never reverse those two moves.

**The Record-Keeper Rule.** Metadata, indices and measurements are set in IBM Plex Mono at `11px` or larger. Prose never wears mono, and mono is never used as a costume for "technical".

## Layout

One centred canvas: `width: min(calc(100% - 2 * var(--gutter)), 1320px)` with `--gutter: clamp(18px, 4vw, 40px)`. The sticky masthead is `72px` (`64px` below `980px`). Sections use `clamp(64px, 7vw, 112px)` vertical padding and a `1px` ink top rule.

The hero is an 8/4 grid: the statement on the left, a bordered record panel on the right, then a nine-column team strip across the full width. The page alternates archive-paper sections with ink insert sections (services, testimonials). The work section is a five-column contact sheet (`4` at `1180px`, `2` at `700px`); services are a three-column package ledger that stacks at `980px`; process is a three-column text grid; the team is a three-column directory (`2` at `980px`, `1` at `700px`); testimonials are a three-column quote grid with a two-column featured quote; contact is a `0.8fr / 1.2fr` split that stacks at `980px`.

**The Ruled Page Rule.** Structure comes from 1px rules, open tables and ink inserts. If a block needs a shadow to separate it, the composition is wrong.

## Elevation & Depth

The dossier is printed: there is no resting shadow, no blur and no glass. Depth is tonal and linear — archive paper against ink-black inserts, graphite seams between plates, a stamped red mark that sits on the surface. Interaction adds only a two-pixel button lift and a slow image scale inside its frame.

**The Flat Stock Rule.** A surface is paper, ink, or a printed rule. Nothing floats, glows or blurs.

## Shapes

Every corner is square (`0px`): buttons, chips, inputs, panels, plates and the form. Portraits and project images are square. The only exception to the grid is the studio stamp, rotated `-6deg`. There are no circles, pills or rounded cards.

**The Square Corner Rule.** Radius is zero. The tilted stamp is the single permitted departure.

## Components

### Masthead

- Sticky archive-paper bar with a 1px ink bottom rule; the logo inverts to ink on paper.
- Navigation is 11px Plex Mono uppercase, separated by 1px graphite rules; the active section turns stamp red with an underline.
- Below `980px` the nav becomes a stacked paper panel under a 42px square toggle, and the header CTA hides.

### Buttons

- **Primary:** stamp-red face, bright-paper lettering, `48px` tall, `0 20px` padding, 11px Plex Mono uppercase with an inline arrow. Hover turns ink black; no shadow.
- **Ghost:** transparent with an ink border; hover fills ink.
- **Small:** `40px` tall, `0 16px` padding, used in the masthead.

### Record Panel

The hero's identity block: a bright-paper panel with an ink border, a header row (`Record / HQ / PH`), four ruled stat rows with tabular numerals, a bordered rubber stamp and a ruled note. The stamp is the only rotated object on the page.

### Team Strip

Nine square grayscale portraits in a ruled row, each with a 13px name. Below `980px` it becomes a snap-scrolling horizontal rail.

### Section Head

A two-column head: headline on the left, intro on the right, aligned to the baseline. No eyebrow and no section number precede the heading.

### Work Contact Sheet

A sticky filter bar holds square chips with tabular counts, a live result status and the full-index toggle. By default it shows six featured records, each a 200px contained image beside a name, kind and one truthful scope line. The toggle opens the complete 22-plate contact sheet; filtering replaces the view with the matching plates and hides the toggle. The grid reflows from five columns to four, two or one, never by hiding plates in place.

### Package Ledger

On ink black, three bordered package columns with a kind label, title, description, bulleted feature list and a tabular price. A wide Systems Development row closes the section. Prices are marked as starting packages, not final quotes.

### Process Ledger

Five ruled rows with a mono index, a title, prose and a short tag. Below them, the payment schedule is a data bar split `30 / 30 / 40`, one segment each in ink, archive-deep and stamp red.

### Team Directory

Nine entries in a ruled three-column grid: a 96px grayscale portrait beside a name, a red role label, a short bio and square skill tags.

### Testimonials

A quote grid on ink black. Each quote opens with a red quotation mark; the featured quote spans two columns and runs larger. Attribution is a red mono name over an ash mono role.

### Brief Form

A bright-paper sheet with a `Project brief / HQ / Form` header. Fields are transparent with a single ink bottom rule, 16px Archivo input text, 11px mono labels and red error lines. Focus turns the rule red with a 2px red underline. The form keeps `novalidate` plus scripted validation and posts to `https://mydevhouse.dev/contact/`.

### Footer Colophon

An ink-black close: oversized wordmark with a red period, a plain-text navigation index, a back-to-top link and a two-line mono copyright row.

## Do's and Don'ts

### Do:

- **Do** keep stamp red for action, index and the seal only.
- **Do** build structure with 1px graphite rules and open tables.
- **Do** set every label and index in Plex Mono at `11px` or larger.
- **Do** alternate archive-paper sections with ink insert sections.
- **Do** keep portraits grayscale and square.
- **Do** preserve the official contact endpoint and the scripted form validation.
- **Do** collapse motion under `prefers-reduced-motion: reduce`.

### Don't:

- **Don't** warm the paper back to cream or beige.
- **Don't** add radius, pills or soft shadows.
- **Don't** use mono on prose or as a "technical" costume.
- **Don't** put an eyebrow or section number above a heading.
- **Don't** color the team portraits or round them.
- **Don't** exceed `6rem` on display type or `-0.035em` on tracking.
- **Don't** introduce a second accent; the stamp is the only signal.
