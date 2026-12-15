---
name: DigiPro Outsourcing Limited
description: A deep-navy, cyan-accented design system for DigiPro's public website.
colors:
  midnight: "#041931"
  aqua: "#55defc"
  panel: "#103451"
  panel-raised: "#1c466b"
  panel-ink: "#a3e5ff"
  background: "#ffffff"
  foreground: "#051e39"
  surface: "#eef5fb"
  copy: "#304961"
  ink-secondary: "#102f4f"
  brand-ink: "#00688c"
  divider: "#bfcede"
  primary: "#006c9d"
  on-primary: "#ffffff"
  tab-hover: "#d7ebfb"
  tab-active: "#073e6d"
  dark-background: "#041222"
  dark-foreground: "#f6fbff"
  dark-surface: "#0c2239"
  dark-card: "#102a44"
  dark-copy: "#d0e1ef"
  dark-brand-ink: "#65e0ff"
  dark-divider: "#365674"
  dark-primary: "#5adfff"
typography:
  hero:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1.055
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "5rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "62px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  heading-sm:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
  lede:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.15em"
  wordmark:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "29px"
    fontWeight: 800
    lineHeight: 1
  wordmark-caption:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  panel: "20px"
  control: "7px"
  action: "19px"
spacing:
  gutter: "86% of the viewport, capped at 80rem"
  section: "clamp(60px, 7vw, 120px)"
  field-gap: "1.25rem"
components:
  button-hero:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.midnight}"
    typography: "{typography.body}"
    rounded: "{rounded.action}"
    padding: "0 1.75rem"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.action}"
  button-outline-on-navy:
    borderColor: "rgba(255, 255, 255, 0.7)"
    backgroundColor: "rgba(4, 25, 49, 0.3)"
    textColor: "#ffffff"
    rounded: "{rounded.action}"
  platform-band:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-secondary}"
  service-panel:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.panel}"
  finance-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  tab-active:
    backgroundImage: "linear-gradient(105deg, #0b5e94, #062f52)"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
  policy-card:
    backgroundColor: "{colors.panel}"
    textColor: "#ffffff"
    rounded: "{rounded.panel}"
  founder-portrait:
    rounded: "9999px"
    size: "104px"
---

# Design System: DigiPro Outsourcing Limited

## Overview

**Creative North Star: "Operations in expert hands."**

The redesigned site reads as a confident, modern B2B operations brand rather than a printed company profile. A deep navy opening with aqua accents gives way to crisp white and pale-blue content bands, rounded white panels and a strong sans-serif hierarchy. The tone is calm and substantial: big statements, generous air, and evidence arranged in tidy, scannable panels.

**Key characteristics:**

- Deep midnight navy for the hero, "Why DigiPro" and contact bands; aqua for primary hero actions, icons and accents
- White and pale-blue content sections grouped into rounded panels with soft, low-opacity shadows
- A single variable sans family (Source Sans 3) across display and body, with tight tracking on large headings
- Full light and dark themes driven by CSS custom properties, with dark values widening the navy family rather than switching palettes
- Lucide line icons, original platform marks and circular founder portraits

## Colors

### Primary

- **Midnight** (`#041931`) is the anchor surface: hero, policy cards, contact band and footer. In dark mode it stays the brand ground while page backgrounds drop to `#041222`.
- **Aqua** (`#55defc`) carries hero calls to action, icon accents, kickers and the hero title period. It is the only high-chroma accent on navy.
- **Brand Ink** (`#00688c`, dark `#65e0ff`) marks roles, icon accents, tab affordances and brand links on light surfaces.
- **Primary** (`#006c9d`, dark `#5adfff`) fills shadcn buttons and the inquiry submit action.

### Neutral

- **Background** (`#ffffff`, dark `#041222`) is the page canvas; **Card** (`#ffffff`, dark `#102a44`) is the form and accordion surface.
- **Surface** (`#eef5fb`, dark `#0c2239`) backs the services section, finance tabs and platform band; `surface-wash` is its soft diagonal gradient variant used inside panels.
- **Foreground** (`#051e39`, dark `#f6fbff`) is headline and body ink. **Copy** (`#304961`, dark `#d0e1ef`) is supporting prose. **Ink Secondary** (`#102f4f`, dark `#edf6ff`) is tab labels and emphasis.
- **Divider** (`#bfcede`, dark `#365674`) draws rules between rows and list items.

### Gradients

- **Deep wash** paints the "Why DigiPro", contact and thank-you bands: a cyan radial glow at the top-right over a 120° navy gradient.
- **Hero** layers three gradients over imagery: a cyan floor glow, a horizontal midnight scrim from 17% to 80%, and a vertical scrim that darkens the base.
- **Platform wash** and **tab-active wash** are light and dark-mode aware; the active finance tab uses a navy gradient rather than a flat fill.

**Color rule.** On navy, body copy uses `slate-100`/`slate-300` and accents use aqua or `sky-200`; on white, accents use Brand Ink. Never place aqua text on white.

## Typography

One family, Source Sans 3 Variable (`@fontsource-variable/source-sans-3`), with system-ui fallback. Weight and scale do the work: 700 for headings and controls, 600 for roles and secondary headings, 400 for prose.

- **Hero** is the only true display size, clamped from 64px to 96px with 1.055 line height and tight tracking; mobile overrides to `10.5vw`.
- **Display** (clamp 2.8rem–5rem) is used by "Contact DigiPro" and the thank-you headline. **Heading** (38–62px), **heading-md** (36–54px) and **heading-sm** (32–44px) scale section titles.
- **Title** (clamp 20–26px) sizes policy and card headings. **Lede** (1.25–1.55rem, 1.45) introduces sections and profiles. **Body** is 1rem at 1.6; large paragraph copy uses `text-lg`.
- **Kickers** are 13px/700 with `0.15em` uppercase tracking, paired with a short aqua rule in the hero and plain uppercase labels elsewhere.
- Founder names scale from 1.35rem to 1.8rem; the credential line below the role is 1rem semibold in Ink Secondary.

## Layout

The shell (`wrap`) is 86% of the viewport capped at 80rem, centered. Sections use `--spacing-section: clamp(60px, 7vw, 120px)` vertical padding. Panels use a 20px radius.

- Hero is a full-height carousel (min 690px, 85svh, max 940px) with its own fixed header offset (95px, 77px on mobile).
- Services uses a 40/60 split; finance uses 38/62 and flips to stacked tabs at 801px; about pairs a 1/1.12 intro with the team chart.
- Benefits form a four-column grid, two columns below 980px and one below 540px. Policy cards are two columns with 16px gaps.
- Founders sit in two columns (gap 2–5rem), each with a 104px portrait that shrinks to 80px below 600px.
- Mobile breakpoints are deliberately pixel-based to preserve the approved layouts: 901px (header/nav), 801px (finance), 760px (services, platform band), 621px (hero type and controls), 600px (founders, contact), 410px (contact grid).

## Elevation & Depth

Depth comes from tone and soft shadow, not borders. Panels use `--panel-shadow` (a long, low-opacity navy shadow plus a faint contact shadow). The fixed header gains a stronger shadow and a denser navy backdrop once scrolled, and the mobile sheet floats over a dimmed page. Gradients (deep wash, hero, tab-active) supply the atmospheric depth; hover states raise contrast rather than lift elements.

## Shapes

- Panels and imagery: 20px `rounded-panel`; policy cards and the inquiry card use the same language.
- Actions: fully rounded pills (`rounded-4xl`, effectively a pill in this theme); icon buttons are circles.
- Finance tabs: 10px `rounded-xl`; the active tab is a navy gradient pill with an aqua arrow.
- Portraits and the company mark are circles; the platform marks stay inside fixed-width cells with `object-contain` and are never recolored.
- Lucide outline icons use 1.6–1.7 stroke widths at 20–36px.

## Components

### Header

Fixed, translucent midnight with `backdrop-blur` and a white/20 bottom border; 94px tall and tightening to 76px after 8px of scroll. It hides on downward scroll and returns on upward scroll, but stays visible while in-page navigation is settling. Desktop links are semibold with an aqua underline on hover and `aria-current="location"` on the active section. Below 901px the links move into a sheet with 44px touch targets; a ghost icon button toggles the theme and an outlined "Get in Touch" action sits beside it.

### Hero carousel

Three photographic slides with a blurred apex transition, autoplaying every 6s and pausing on hover, focus, touch and hidden tabs. Each slide: aqua-ruled kicker, two-line 700 headline ending in an aqua period, short lede, and an aqua pill CTA. Slide progress uses a two-tone bar with `01`/`03` counters; prev/next outline buttons fade in on hover and sit at the bottom corners on mobile. Swipe gestures are supported and reduced motion disables autoplay.

### Platform band and marquee

Pale gradient band with a left-aligned heading and an edge-masked marquee of eight real platform logos. Two identical tracks run a 36s linear loop; the container pauses both on hover or press. Reduced motion replaces the marquee with a static grid and hides the duplicate track.

### Services accordion

Pale surface section with a 40/60 split: heading and office photo on the left, a white shadowed accordion on the right. Each item pairs a Brand Ink Lucide icon with a 600-weight title and a plus/minus icon; one panel is open at a time, with copy indented to the title and a divider between rows.

### Finance tabs

Heading, lede and a three-item tab list on the left; a pale panel of task rows on the right. Desktop tabs are vertical pills; below 801px they become a three-column horizontal row above the panel. The active tab uses the navy gradient with white text and an aqua arrow. All panels share a subgrid so switching tabs never changes the section height; hidden panels stay in the grid and only fade visibility.

### Why DigiPro

Deep-wash navy band. Four outlined aqua icons with short benefit copy in a four-column grid. Below it, a two-column set of raised policy cards (`panel` fill, white/15 ring) whose triggers hide the default chevron and expand into icon-led detail rows. Divider borders are suppressed on the last row to avoid a double rule.

### About, team chart and founders

White section. The intro pairs a heading and two paragraphs with a container-query team card: a multicolor segmented donut, a count-up "50+" total and a six-row legend with tabular counts. Founders follow a top rule in a two-column layout; each profile is a circular portrait spanning two rows beside the name and Brand Ink role, then a bold credential line and two short bio paragraphs.

### Contact, inquiry form and footer

Deep-wash band with a two-column split: "Let's talk" kicker, display heading, email link and a four-cell contact grid (offices, phones, emails) on the left; a white inquiry card on the right. Fields sit under persistent labels with a 2px Brand Ink focus outline; the message is required with custom validation. The submit is a primary pill with an arrow icon. The footer repeats the mark, site URL and copyright on a white/20 top rule.

### Thank-you page

Standalone dark page that forces the dark theme and shares the deep-wash gradient. An aqua check inside a tinted circle, the display headline, a short confirmation, an aqua "Return home" pill and an outlined "Email us" pill, with the company mark above and a contact footer below.

## Do's and Don'ts

- Do build page bands from the existing tokens (`bg-surface`, `bg-midnight`, `bg-deep-wash`, `bg-surface-wash`, `shadow-panel`) rather than inventing new surfaces.
- Do keep large headings at 700 with tight tracking, and reserve aqua for navy surfaces and accents.
- Do preserve both themes by styling with the custom properties in `src/styles/global.css`; use `dark:` only for one-off image swaps such as the QuickBooks and Workday marks.
- Do keep motion subtle and honor `prefers-reduced-motion` for the marquee, carousel and reveal animations.
- Don't add borders or hard shadows to panels that already use `shadow-panel`.
- Don't recolor the platform logos or crop founder portraits below their circular frame.
- Don't reintroduce the old serif display face or square controls; the current identity is a single sans family with pill actions and rounded panels.

Implementation lives in `@src/styles/global.css`, `@src/pages/index.astro` and `@src/components/*.svelte`.
