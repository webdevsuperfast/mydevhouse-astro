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

<!-- impeccable:design-map -->
Name: MyDevHouse HQ
Colors: primary: stamp-red #c4381f; neutral: archive-paper #eef0ea; primary: stamp-red-ink #e26045; neutral: archive-paper-deep #e2e5dc; neutral: archive-paper-bright #f7f8f3 (+6 more in the sidecar)
Fonts: Archivo (display, headline, title, body, body-small); IBM Plex Mono (label)
Type sizes: display clamp(3.2rem, 8.2vw, 6rem), headline clamp(2.4rem, 5vw, 4.4rem), title 1.3rem, body 16px, body-small 14px, label 11px
Spacing: hairline 1px, tight 8px, control 12px, gap 24px, block 48px, section clamp(64px, 7vw, 112px), gutter clamp(18px, 4vw, 40px)
Radius: square 0px
North Star: "The Studio Dossier"
Rules:
- The One Stamp Rule. Red marks action, index and the studio seal.
- The Archive Stock Rule. The ground stays cool file stock.
- The Tight Type Rule. Display type gets negative tracking and a tight line box; small type gets positive tracking and uppercase.
- The Record-Keeper Rule. Metadata, indices and measurements are set in IBM Plex Mono at `11px` or larger.
- The Ruled Page Rule. Structure comes from 1px rules, open tables and ink inserts.
- The Flat Stock Rule. A surface is paper, ink, or a printed rule.
- The Square Corner Rule. Radius is zero.
Don't:
- Don't warm the paper back to cream or beige.
- Don't add radius, pills or soft shadows.
- Don't use mono on prose or as a "technical" costume.
- Don't put an eyebrow or section number above a heading.
- Don't color the team portraits or round them.
- Don't exceed `6rem` on display type or `-0.035em` on tracking.
- Don't introduce a second accent; the stamp is the only signal.
Do:
- Do keep stamp red for action, index and the seal only.
- Do build structure with 1px graphite rules and open tables.
- Do set every label and index in Plex Mono at `11px` or larger.
- Do alternate archive-paper sections with ink insert sections.
- Do keep portraits grayscale and square.
- Do preserve the official contact endpoint and the scripted form validation.
- Do collapse motion under `prefers-reduced-motion: reduce`.
Components (18): Masthead, Buttons, Record Panel, Team Strip, Section Head, Work Contact Sheet, Package Ledger, Process Ledger, Team Directory, Testimonials, Brief Form, Footer Colophon, Button Pair, Filter Bar, Work Plate, Package Card, Payment Bar, Brief Field
Full: .impeccable/design-full.md (read a section when you need its detail)
