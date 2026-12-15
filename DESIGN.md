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

<!-- impeccable:design-map -->

Name: DigiPro Outsourcing Limited
Colors: primary: primary #006c9d; primary: on-primary #ffffff
Fonts: Source Sans 3 Variable (hero, display, heading, heading-sm, title, lede, body, label, wordmark, wordmark-caption)
Type sizes: hero 6rem, display 5rem, heading 62px, heading-sm 44px, title 26px, lede 1.55rem, body 1rem, label 13px, wordmark 29px, wordmark-caption 10px
Spacing: gutter 86% of the viewport, capped at 80rem, section clamp(60px, 7vw, 120px), field-gap 1.25rem
Radius: panel 20px, control 7px, action 19px
North Star: "Operations in expert hands."
Rules:

- Color rule. On navy, body copy uses `slate-100`/`slate-300` and accents use aqua or `sky-200`; on white, accents use Brand Ink.
  Don't:
- Don't add borders or hard shadows to panels that already use `shadow-panel`.
- Don't recolor the platform logos or crop founder portraits below their circular frame.
- Don't reintroduce the old serif display face or square controls; the current identity is a single sans family with pill actions and rounded panels.
  Do:
- Do build page bands from the existing tokens (`bg-surface`, `bg-midnight`, `bg-deep-wash`, `bg-surface-wash`, `shadow-panel`) rather than inventing new surfaces.
- Do keep large headings at 700 with tight tracking, and reserve aqua for navy surfaces and accents.
- Do preserve both themes by styling with the custom properties in `src/styles/global.css`; use `dark:` only for one-off image swaps such as the QuickBooks and Workday marks.
- Do keep motion subtle and honor `prefers-reduced-motion` for the marquee, carousel and reveal animations.
  Components (13): Header, Hero carousel, Services accordion, Finance tabs, Why DigiPro, Thank-you page, Primary services link, Inquiry submit button, Inquiry fields, Masthead navigation, Finance process disclosure, Business services entry, Leader biography disclosure
  Map: src/styles/global.css
  Full: .impeccable/design-full.md (read a section when you need its detail)
