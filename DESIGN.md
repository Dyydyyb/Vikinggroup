---
name: Viking Group Argentina
description: Architectural engineering showroom design system for powersports, marine propulsion, power generation, and national RIB shipyard craftsmanship.
colors:
  deep-marine-navy: "#0F294A"
  deep-harbor-navy: "#091B33"
  navy-hover: "#163B68"
  cta-amber: "#B45309"
  cta-amber-hover: "#92400E"
  signal-beacon-amber: "#F59E0B"
  polaris-crimson: "#C8102E"
  hull-carbon: "#0B0F14"
  carbon-chassis: "#111822"
  carbon-footer: "#090D12"
  carbon-media: "#161E29"
  technical-deck-white: "#F8FAFC"
  pure-studio-white: "#FFFFFF"
  hairline-steel: "#E2E8F0"
  slate-spec: "#475569"
  slate-muted: "#94A3B8"
typography:
  display:
    fontFamily: "Barlow Condensed, system-ui, -apple-system, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, system-ui, -apple-system, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Barlow Condensed, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.05em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.cta-amber}"
    textColor: "{colors.pure-studio-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.cta-amber-hover}"
    textColor: "{colors.pure-studio-white}"
  button-navy:
    backgroundColor: "{colors.deep-marine-navy}"
    textColor: "{colors.pure-studio-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-navy-hover:
    backgroundColor: "{colors.navy-hover}"
    textColor: "{colors.pure-studio-white}"
  button-ghost-dark:
    backgroundColor: "{colors.hull-carbon}"
    textColor: "{colors.technical-deck-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  card-catalog:
    backgroundColor: "{colors.pure-studio-white}"
    textColor: "{colors.hull-carbon}"
    rounded: "{rounded.none}"
    padding: "16px"
  card-ecosystem:
    backgroundColor: "{colors.carbon-chassis}"
    textColor: "{colors.pure-studio-white}"
    rounded: "{rounded.none}"
    padding: "20px"
  input-command:
    backgroundColor: "{colors.pure-studio-white}"
    textColor: "{colors.hull-carbon}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "14px 16px"
  chip-spec:
    backgroundColor: "{colors.technical-deck-white}"
    textColor: "{colors.slate-spec}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
---

# Design System: Viking Group Argentina

## Overview

**Creative North Star: "The Engineering Showroom"**

Viking Group Argentina's interface behaves like a flagship powersports, marine propulsion, and shipyard engineering showroom—modeled after the mechanical discipline of official Polaris, Mercury Marine, and BRP technical publications. Full-bleed action and studio photography carry the emotional weight, while crisp architectural white (`#F8FAFC`) and dark hull-carbon (`#0B0F14`) bands alternate to separate deep catalog inspection from brand authority, ecosystem routing, and conversion.

Rather than softening the industrial subject with decorative gradients, floating pills, or translucent blur cards, every surface is sharp-cornered (`0px`), structured by 1px hairline seams, and engineered to WCAG 2.1 AA contrast and keyboard standards for both recreational buyers and B2B procurement engineers evaluating factory specification PDFs.

**Key Characteristics:**
- High-contrast light/dark architectural band rhythm alternating Technical Deck White and Hull Carbon around Deep Marine Navy anchor zones.
- Zero-radius precision geometry (`0px`) across buttons, cards, inputs, drawers, and spec chips—signaling factory hardware rather than generic consumer SaaS.
- Condensed industrial display headlines (`Barlow Condensed`, balanced wrapping) paired with tabular technical prose (`Inter` with `tabular-nums` and `12px` strict minimum UI floor).
- Flat surfaces at rest with purposeful state elevation (`cubic-bezier(0.22, 1, 0.36, 1)` fine-pointer hover zoom, minimalist summary scrim without footer duplication, and soft lift shadow).
- Explicit rejection of purple/neon gradients, decorative glassmorphism, eyebrow labels above headings, and emoji icons.

## Colors

A disciplined naval and industrial palette defined normatively via CSS `@theme` tokens, calibrated so every white-on-amber CTA (`5.02:1`), dark-surface amber signal (`6.0:1–7.87:1`), muted placeholder, and footer copyright passes WCAG 2.1 AA (`≥ 4.5:1`).

### Primary
- **Deep Marine Navy** (`#0F294A`): Institutional anchor for the Trust Bar, active filter states, specification table headers, primary dark action cards, and scrollbar thumb.
- **Deep Harbor Navy** (`#091B33`): Darker maritime register used for the top institutional utility strip.
- **Navy Hover** (`#163B68`): Interactive hover elevation for navy surfaces and buttons.

### Secondary
- **CTA Amber** (`#B45309`): WCAG AA verified conversion fill (`5.02:1` with Pure Studio White text) reserved strictly for primary CTAs ("Cotizar por WhatsApp", "Canal Principal", active quick-intents) and light-ground interactive link hovers (`4.79–5.02:1`).
- **CTA Amber Hover** (`#92400E`): Deeper pressed/hover register (`6.69:1` with white text).
- **Signal Beacon Amber** (`#F59E0B`): High-luminance dark-surface signal accent (`7.87:1` on Hull Carbon, `6.00:1` on Deep Marine Navy) used exclusively for dark-mode icons, active borders, focus rings, and dark-card telemetry labels—never as a background behind white text.
- **Polaris Crimson** (`#C8102E`): Brand-specific division token reserved exclusively for Polaris off-road editorial cues.

### Neutral
- **Hull Carbon** (`#0B0F14`): Primary dark canvas for Hero, sticky Navbar, Instagram Ecosystem, Contact Footer, and dark media frames (`color-scheme: dark`).
- **Carbon Chassis** (`#111822`): Elevated dark container surface for the Hero Router shell, Instagram cards, and quote form.
- **Carbon Footer** (`#090D12`): Deep bottom anchor for the institutional directory and legal bar.
- **Carbon Media** (`#161E29`): Backing surface for dark thumbnail containers.
- **Technical Deck White** (`#F8FAFC`): Primary light ground for Brand Bento, Master Catalog, Heritage section, and Technical Spec Drawer body.
- **Pure Studio White** (`#FFFFFF`): Clean optical floor for product cards, studio cutout photography stages, search bar, and spec tables.
- **Hairline Steel** (`#E2E8F0`): Crisp 1px structural borders and dividers on light surfaces (`rgba(255,255,255,0.12–0.20)` on dark surfaces).
- **Slate Spec** (`#475569`): Accessible secondary technical copy, inactive tab counters, light-ground placeholders (`7.58:1` on white), and spec keys.
- **Slate Muted** (`#94A3B8`): Accessible secondary copy, dark-form placeholders, and footer copyright on Hull Carbon / Carbon Footer (`7.1:1–7.4:1`).

### Named Rules
**The Rationed Signal Rule.** CTA Amber (`#B45309`) and Signal Beacon Amber (`#F59E0B`) occupy less than 10% of any viewport, strictly split by polarity: `#B45309` carries white button text, while `#F59E0B` carries dark-ground icons, borders, and focus rings.

**The Studio Cutout Floor Rule.** Product photography with transparent PNG backgrounds or white factory studio backdrops always sits on Pure Studio White (`#FFFFFF`) with `object-fit: contain` (evaluated per image across multi-angle galleries), while full-bleed action photography sits on Hull Carbon (`#0B0F14`) with `object-fit: cover`.

## Typography

**Display Font:** `Barlow Condensed` (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** `Inter` (with `system-ui, -apple-system, sans-serif` fallback)

**Character:** Compact, authoritative factory-brochure headlines in uppercase `Barlow Condensed` (using `text-wrap: balance`) establish immediate powersports and marine credibility, balanced by legible `Inter` (`text-wrap: pretty`, `tabular-nums`, strict `12px / 0.75rem` minimum floor across all UI chrome, badges, captions, and legal text).

### Hierarchy
- **Display** (`800`, `2.25rem–4.5rem`, `line-height: 0.95`, `letter-spacing: -0.015em`, uppercase): Hero division headlines only.
- **Headline** (`800`, `2.25rem–3rem`, `line-height: 0.98`, `letter-spacing: -0.015em`, uppercase): Primary section titles without floating eyebrows.
- **Title** (`700–800`, `1.25rem–1.875rem`, `line-height: 1.05`): Product model names, Bento division titles, drawer headers, and Instagram account headings.
- **Body** (`400–500`, `0.875rem–1rem`, `line-height: 1.5–1.6`, max measure `65–75ch`): Summaries, heritage copy, and specification descriptions.
- **Label** (`600–700`, `0.75rem`, `letter-spacing: 0.05em`, uppercase): Strict `12px` floor for buttons, brand/category badges, spec chips, form labels, captions, and footer metadata.

### Named Rules
**The Direct Heading Rule.** Never place decorative uppercase eyebrows or section numbers (`01 / 02`) above section headings; the condensed display `<h2>` carries its own hierarchy, paired on the right with dynamically derived tabular telemetry or filter controls.

**The Tabular Spec Rule.** Every numeric telemetry value—horsepower, displacement, kVA, weight, phone numbers, counts, and social metrics—applies `font-variant-numeric: tabular-nums`.

## Layout

- **Max Container:** Centered `1400px` architectural frame (`max-w-[1400px]`) with `16px` mobile (`px-4`) and `24px` desktop (`sm:px-6`) gutters and `scroll-mt-20 lg:scroll-mt-32` anchor clearance on every section.
- **Vertical Rhythm:** Generous section separation (`64px` mobile / `96px` desktop) separated by 1px full-bleed borders and alternating light/dark polarity.
- **Grid Systems:**
  - **Brand Bento:** Asymmetric 12-column editorial grid on `lg` (`7+5` top tier with 2-row Polaris anchor, balanced `4+4+4` lower tier).
  - **Master Catalog:** Toggleable **Showroom Grid** (`1 → 2 → 3 → 4` columns, `20px` gutter) and **B2B Engineering Table** (`Tabla B2B`) with numeric HP/kVA sort, `Con Brochure PDF` filter, and 3-model side-by-side comparison modal.
  - **Instagram Ecosystem:** Balanced 12-column bento (`6+6`, `4+4+4`, `6+6`) when all 7 accounts render so no card compresses into a cramped 3-column lane.
  - **Responsive Breakpoints:** Mobile-first (`< 640px`), `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`; mobile interactive targets enforce `min-h-[44px]` and horizontal scroll rails apply a right-edge fade cue.

## Elevation & Depth

Viking Group Argentina follows a **flat-by-default, elevation-on-state** depth system. At rest, surfaces sit flush on their architectural canvas and separate through 1px hairline borders and tonal surface shifts. Shadows enter exclusively to communicate elevated interaction: hovering a catalog unit, lifting the Hero intent router, or floating modal overlays (`ProductDrawer`, `CompareModal`, `CompareTray`).

### Shadow Vocabulary
- **Card Resting Hairline** (`box-shadow: 0 1px 2px rgba(11, 15, 20, 0.04)`): Subtle optical separation on resting white catalog cards.
- **Card Hover Lift** (`box-shadow: 0 14px 32px rgba(11, 15, 20, 0.10)`): Soft directional elevation revealed on desktop hover alongside border darkening to `rgba(15, 41, 74, 0.50)`.
- **Overlay Surface** (`box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25)`): Structural separation for Hero router, Product Drawer, Comparator Modal, and active Compare Tray.

### Named Rules
**The Flat-By-Default Rule.** Cards, filter strips, and stat panels stay flat at rest with 1px hairline borders; drop shadows appear only on state elevation or open overlays.

**The Zero-Halo Rule.** Never apply zero-offset neon glows or `0 0 0 1px` colored ring shadows on cards; active selection uses crisp `border-2 border-amber-signal` or native `2px` `:focus-visible` outlines.

## Shapes

- **Corner Geometry:** Strict zero radius (`0px`) across all buttons, cards, bento tiles, inputs, filter pills, spec chips, drawers, modals, and badges.
- **Borders:** Uniform `1px solid` hairline strokes (`2px` exclusively on active primary routed cards and the sticky comparator tray top seam).
- **Motion Signature:** One industrial deceleration curve (`cubic-bezier(0.22, 1, 0.36, 1)`), zero permanent `will-change` at rest, desktop hover effects strictly gated behind `@media (hover: hover) and (pointer: fine)`, and comprehensive `@media (prefers-reduced-motion: reduce)` + JS guards.

## Components

### Buttons
Rectilinear controls (`0px`) with `12px` minimum uppercase `Inter` bold typography and `min-h-[44px]` mobile touch height.
- **Primary (Conversion):** CTA Amber (`#B45309`) fill, Pure Studio White (`#FFFFFF`) text (`5.02:1` AA); transitions to CTA Amber Hover (`#92400E`, `6.69:1`) on hover.
- **Secondary (Institutional):** Deep Marine Navy (`#0F294A`) fill, Pure Studio White (`#FFFFFF`) text; transitions to Navy Hover (`#163B68`).
- **Outline / Utility:** Pure Studio White or Hull Carbon fill with 1px hairline stroke and `aria-pressed` state toggling.

### Chips
Straight-edged (`0px`) `12px` technical telemetry badges (`#F8FAFC` fill, `#E2E8F0` border, `#475569` tabular text) and `min-h-[44px]` mobile / `36px` desktop filter pills.

### Cards / Containers
- **Showroom Product Card:** Pure Studio White (`#FFFFFF`) with 1px Hairline Steel border, single clickable media+title trigger opening `ProductDrawer` (eliminating redundant Tab stops), minimalist fine-pointer hover scrim revealing the engineering summary without duplicating footer actions, optional 1-click `PDF` download + `Comparar` toggle, and unified `#B45309` WhatsApp CTA.
- **Instagram Ecosystem Card:** Carbon Chassis (`#111822`) upgrading to Deep Marine Navy (`#0F294A`) + `border-2 border-amber-signal` when ranked as the primary routed channel; unmatched cards remain fully legible (`≥ 5:1`) with muted chrome rather than dimmed text opacity.

### Inputs / Fields
- **Hero Command Search:** Accessible `<form role="search">` on Pure Studio White (`#FFFFFF`) with full-bar `focus-within:ring-2` (`#F59E0B`), `Enter`-to-submit, clear button, and Navy submit trigger.
- **Standalone & Dark Inputs:** Preserve global `2px solid #F59E0B` `:focus-visible` outline (never stripped by `focus:outline-none`), high-contrast placeholders (`#475569` on light, `#94A3B8` on dark), and `color-scheme: dark` on dark sections.

### Navigation
- Sticky `#0B0F14/95` bar with desktop `36px` Deep Harbor Navy utility strip, `IntersectionObserver` scroll-spy (`aria-current="location"`), global `/` search shortcut, mobile search button, `min-h-[44px]` controls, `aria-expanded` drawer toggle, and persistent `#B45309` WhatsApp CTA (eliminating the need for an occluding floating FAB).

### Product Technical Spec Drawer & Side-by-Side Comparator
- Code-split lazy-loaded WAI-ARIA modal dialogs (`ProductDrawer` & `CompareModal`) with `inert` background shell, initial focus management, `Tab`/`Shift+Tab` focus trap, `Escape` + Back-history dismissal (`?modelo=<id>`), and trigger focus restoration.
- Supports per-image `contain` vs `cover` gallery rendering, 1-click official PDF brochure or `"Solicitar Ficha PDF"` fallback, B2B corporate email quoting (`mailto:info@astillerosviking.com.ar`), print-friendly sheet layout, and up to 3-model side-by-side comparison via `CompareTray`.

## Do's and Don'ts

### Do:
- **Do** consume `@theme` semantic CSS tokens exclusively across all components rather than raw arbitrary hex strings.
- **Do** preserve WCAG 2.1 AA contrast (`≥ 4.5:1`) everywhere—using `#B45309` for white-text amber CTAs and `#F59E0B` only on dark carbon/navy grounds.
- **Do** maintain a strict `12px` (`text-xs`) minimum font size across badges, captions, and legal metadata, with `tabular-nums` on all numeric telemetry.
- **Do** keep corners sharp (`0px`), enforce `min-h-[44px]` mobile touch targets, and gate hover-only effects behind `@media (hover: hover) and (pointer: fine)`.
- **Do** trap keyboard focus, mark background content `inert`, and restore focus on every modal dialog (`ProductDrawer`, `CompareModal`).

### Don't:
- **Don't** place white text on `#D97706` or `#F59E0B`, or dim readable text containers with `opacity-55`.
- **Don't** strip `:focus-visible` outlines with `focus:outline-none` on standalone inputs or ship auto-rotating carousels without an explicit Pause button and `prefers-reduced-motion` guard.
- **Don't** duplicate card footer buttons inside hover overlays or mount floating FABs that cover interactive card CTAs.
- **Don't** introduce purple/neon gradients, rounded pill buttons, eyebrow labels above headings, `10px` badges, or Unicode emoji icons.
- **Don't** leave permanent `will-change: transform` on idle grid items or inline heavy detail datasets into the initial JS entry bundle.
