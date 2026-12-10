---
name: DigiPro Outsourcing Limited
description: A business-journal design system for DigiPro’s public website.
colors:
  primary: "#2672ab"
  primary-hover: "#185f94"
  brand-mark: "#0098db"
  on-primary: "#ffffff"
  paper: "#ffffff"
  deep-paper: "#eef3f8"
  navy-ink: "#10243a"
  muted-ink: "#465b71"
  rule: "#b3c0ce"
  field-border: "#6d8196"
  reverse-muted: "#cbd8e6"
  status-in-practice: "#23734f"
  status-in-progress: "#a3590d"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "4.25rem"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Noto Sans, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Noto Sans, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: "0.92rem"
    fontWeight: 650
  action:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Noto Sans, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: "0.91rem"
    fontWeight: 650
    lineHeight: 1.35
  process-title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.02
  team-total-min:
    fontSize: "2.75rem"
  team-total-max:
    fontSize: "4.25rem"
  qualification-count:
    fontSize: "1.85rem"
rounded:
  square: "0px"
spacing:
  gutter-min: "1.25rem"
  gutter-max: "5rem"
  section-min: "3.25rem"
  section-max: "6.5rem"
  shell-max: "80rem"
  icon-gap: "0.65rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0.7rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.square}"
    padding: "0.68rem"
  masthead-nav:
    textColor: "{colors.navy-ink}"
    typography: "{typography.label}"
    padding: "0.6rem 0rem"
  process-disclosure:
    textColor: "{colors.navy-ink}"
    typography: "{typography.process-title}"
  process-disclosure-hover:
    backgroundColor: "{colors.paper}"
  service-entry:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-ink}"
    padding: "1rem 0rem 1.3rem"
  leader-biography:
    textColor: "{colors.navy-ink}"
---

# Design System: DigiPro Outsourcing Limited

## Overview

**Creative North Star: "The Business Journal"**

DigiPro reads like a business journal. White, pale blue and navy support a substantial serif headline. Wide margins and horizontal rules help readers move between short introductions, detailed service lists and supporting evidence.

Imagery comes from the company profile. The opening illustration sits on navy, the services illustration sits on white, and the eight platform marks keep their original colors on white tiles. Thin line icons lead readers into process rows and identify contact details.

**Key Characteristics:**

- Source Serif 4 headlines with system sans-serif copy and controls
- White and pale blue content sections, a navy opening, and blue actions
- Flat sections and square controls with generous margins
- Company profile imagery and the original cyan DigiPro mark

## Colors

### Primary

- **Action Blue** fills primary actions throughout the site and marks direct contact links, keyboard focus, the form caret, and text selection.
- **Deep Blue** deepens the primary button and direct contact links on hover.
- **White** supplies text on blue actions and selection.
- **Cyan** is reserved for the DigiPro mark.
- Governance uses green beside **In practice** and amber beside **In progress**. The labels convey status independently of color.

### Neutral

- **Paper** is the main canvas, the platform tile fill and the field fill. It also serves as headline text on Navy Ink.
- **Deep Paper** groups finance, platform and contact content and backs portraits.
- **Navy Ink** carries headlines, navigation and strong rules. It fills the opening.
- **Muted Ink** supplies supporting prose, field annotations and addresses on light surfaces.
- **Rule** defines fine dividers and the platform grid. **Field Border** gives text inputs a stronger outline.
- **Reverse Muted** supplies supporting copy and the outline of the secondary action on Navy Ink.

**Action colors.** Use white text on blue for primary actions. On navy, keep the blue outline visible when the button darkens on hover.

## Typography

Source Serif 4 at weight 600 gives headlines and indexed titles the feel of print. Georgia carries the display role while the local font loads. The system sans-serif handles prose, navigation, labels, form controls and contact details.

- **Display** scales from 2.8rem to 6rem, with 0.98 line height and tight tracking.
- **Headline** scales from 2.15rem to 4.25rem. **Title** scales from 1.4rem to 2rem. Both use 1.02 line height.
- **Process title** uses the section title scale of 1.4rem to 2rem. Team totals and qualification counts use tabular numerals.
- **Body** uses 1rem with 1.6 line height. Paragraphs cap at 70ch, with shorter measures for section introductions.
- **Labels** use compact, semibold sans-serif in sentence case. Qualification counts use tabular numerals.

## Layout

The centered shell caps at 80rem. Side gutters scale from 1.25rem to 5rem and section spacing scales from 3.25rem to 6.5rem. Paper and ink sections may span the viewport while their contents share the shell edges.

Wide section headings pair a headline with a shorter supporting column. The opening pairs the service offer and actions with a company profile image. Service and contact content use a 1 to 1.2 split. Below 52rem, a compact menu replaces the desktop links and contact strip. At 46rem and below, the opening, heading, service, contact, team and governance columns follow a single reading order. At 34rem and below, paired forms and content lists become single columns, and the platform grid reduces from four columns to two.

## Elevation & Depth

Paper, Deep Paper and Navy Ink establish hierarchy through changes in background tone. Fine rules divide related entries, with a stronger rule introducing the inquiry form. Controls stay flat through hover and focus, with background changes, underlines and outlines indicating state. A soft shadow separates the open mobile menu from the content below.

## Shapes

Buttons, fields, section imagery and grid cells use square corners. The circular company mark appears in the masthead and footer. Use simple outline icons with round caps and joins at 24px for editorial labels and 16px for contact details. Keep platform marks within their cells using contain sizing. Founder portraits use circular crops with source framing adjusted to give faces similar scale.

## Components

### Primary action

Primary actions use square corners, a 3rem minimum height and white text on blue. The navy opening pairs a blue Services link with an outlined inquiry link. Use a 2px blue focus outline on paper and a light outline on navy.

### Form fields

Fields sit beneath persistent labels. A one-pixel Field Border defines square Paper inputs, with Navy Ink for entered text and Action Blue for the caret and focus outline. Optional annotations use Muted Ink at regular weight. The message field can resize vertically.

### Masthead navigation

The company mark and stacked wordmark sit beside service, finance, and company links and a filled contact action. The masthead stays at the top while scrolling. Below 52rem, a native disclosure opens the same links in a paper panel with 2.75rem touch targets. In-page navigation lands on focusable headings just below the masthead. Escape closes the mobile panel and returns focus to its control.

### Finance process disclosure

A ruled native disclosure pairs a line icon and serif process title with a trailing plus. The pale-blue row fills with white on hover. In the open state the indicator becomes a minus, and the scope appears in an inset list beneath the title.

### Service entries, qualifications, and governance

The service introduction pairs the section heading with its illustration. The lists below use the full section width, with two columns on larger screens and one on phones. Service entries pair distinct line icons with navy serif titles, and the lists and scope descriptions align to the title text. Team size and the six qualification counts use a numeric hierarchy and visible labels. The governance board groups practices under written status labels.

### Platform tiles and leadership profiles

Platform cells center a contained mark above its visible name. Leadership profiles use a thin top rule, a portrait, serif name, sans-serif role and summary, and an underlined native disclosure for the longer biography.

## Do's and Don'ts

- Do align full-width sections to the same inner shell and use rules to group related material.
- Do use the approved company profile images and preserve the proportions of portraits and platform marks.
- Do use visible focus outlines and preserve the native open and closed states of disclosures.
- Don't add shadows to the ruled rows, tiles or form controls.
- Don't recolor the platform marks to match the site palette.

Implementation is defined in `@src/styles/global.css`, `@src/pages/index.astro` and `@src/components/Icon.astro`.
