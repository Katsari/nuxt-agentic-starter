---
name: Nuxt Agentic Starter
description: Borderless archival-paper and carbon-charcoal starter system with tinted surfaces and sliding tactile motion.
colors:
  primary: "#16754e"
  primary-soft-light: "#e4f3eb"
  primary-dark: "#4db383"
  primary-soft-dark: "#132b22"
  surface-light: "#faf9f5"
  surface-subtle-light: "#f1efe9"
  surface-dark: "#0e1013"
  surface-subtle-dark: "#1b1f27"
  ink-light: "#1c1d20"
  ink-muted-light: "#52565e"
  ink-dark: "#f1f2f4"
  ink-muted-dark: "#9da4b0"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  surface-tint:
    backgroundColor: "{colors.surface-subtle-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: Nuxt Agentic Starter

<!-- Starter design system for this template. Replace with your product's visual world via `$impeccable init` and `$impeccable shape` or `$impeccable document`. -->

## Overview

**Creative North Star: "Quiet Paper with Tinted Surfaces"**

A calm, mobile-first visual system inspired by archival research monographs. Surfaces separate through warm tonal fills (`#f1efe9` in Light, `#1b1f27` in Dark) instead of heavy box borders, paired with pine-emerald accents, `Schibsted Grotesk` typography, and crisp sliding-pill interactions.

**Key Characteristics:**
- Borderless tinted surfaces replace boxed cards; 1px hairline rules appear only between major layout bands and list rows.
- Full Light (`#faf9f5`) and Dark (`#0e1013`) parity using shared CSS custom properties mapped to Nuxt UI v4 semantic tokens.
- Exponential ease-out motion (`cubic-bezier(0.16, 1, 0.3, 1)`) for sliding tab indicators, theme icon swaps, and tactile button presses.
- Mobile-first ergonomics with 44px touch targets on narrow screens, `overflow-x: clip`, and `safe-area-inset-bottom` padding.

## Colors

Warm archival paper and matte charcoal carry 90% or more of every viewport so soft pine tints and emerald accents mark live state and primary actions without visual noise.

### Primary
- **Pine Solid** (`#16754e` light, `#4db383` dark): primary actions, focus outlines, and italic display emphasis.
- **Pine Soft** (`#e4f3eb` light, `#132b22` dark): tinted status chips, icon wells, and text selection highlights.

### Neutral
- **Archival Ground** (`#faf9f5` light, `#0e1013` dark): primary page canvas.
- **Tinted Subtle Surface** (`#f1efe9` light, `#1b1f27` dark): borderless containers, tab tracks, inline code, and interactive rows.
- **Ink and Muted Ink**: WCAG AA contrast across both themes (`#1c1d20` / `#52565e` light, `#f1f2f4` / `#9da4b0` dark).

### Named Rules
**The Tinted Surface Rule.** Prefer tonal surface fills (`--surface-subtle`, `--accent-soft`) over boxed `1px` borders around containers. Reserve hairlines (`--surface-rule`) for horizontal dividers between rows or header/footer bands.

## Typography

**Display and Body Font:** Schibsted Grotesk (Google, self-hosted via `@nuxt/fonts`, preloaded)
**Label/Mono Font:** IBM Plex Mono (Google, self-hosted via `@nuxt/fonts`, tabular numerals)

**Character:** Crisp neo-grotesque designed for digital product interfaces and mobile reading, paired with grounded monospaced technical metadata.

### Hierarchy
- **Display** (600, `clamp(2.25rem, 6.5vw, 3.75rem)`, `1.06` line-height, `-0.03em` tracking): hero headline, balanced across mobile and desktop.
- **Section Heading** (600, `1.25rem` to `1.5rem`, `-0.025em` tracking): clear scale and weight step above UI copy.
- **Body** (400 to 500, `15px` to `17px`, `1.65` line-height): constrained to `60ch` max measure with `text-wrap: pretty`.
- **Technical Data** (400 to 500, `0.75rem`, `IBM Plex Mono`, tabular numerals): commands, routes, timestamps, and runtime badges.

## Layout

Single centered `UContainer` (`max-w-4xl`) with generous vertical rhythm (`40px` to `80px` padding). On mobile (`< 640px`), primary buttons stack full-width with `44px` minimum height, tabs span full width, and header links stay uncluttered without horizontal scroll.

## Elevation & Depth

Flat tonal layering by default. Soft elevation (`--shadow-pill`) appears strictly on active floating pills inside `UiSlidingTabs` so interactive state reads immediately without boxed chrome.

## Shapes

Nested radius hierarchy: `6px` for inline chips and code pills, `8px` for active sliding pills, `10px` (`--ui-radius`) for buttons and inputs, `11px` for tab tracks, and `14px` for tinted section panels.

## Components

### Sliding Tabs (`UiSlidingTabs.vue`)
- Borderless tinted track (`--surface-subtle`) with a smooth `220ms` exponential-ease active pill (`--surface-card` + `--shadow-pill`).
- Full keyboard arrow, Home, and End navigation with `38px` mobile touch height.

### Buttons
- Primary button uses pine fill; secondary controls use soft tinted fills (`--surface-subtle`, hover `--surface-hover`) with tactile `active:scale-[0.98]` press feedback and Coolicons (`i-ci-*`).

### Navigation
- Sticky `56px` translucent header (`bg-[var(--surface-bg)]/90 backdrop-blur-md`) with a single hairline bottom rule and an animated `<Transition name="icon-swap">` Light/Dark toggle.

## Do's and Don'ts

### Do:
- **Do** separate panels with tonal tint fills (`surface-tint`) instead of drawing boxes around every group.
- **Do** keep mobile tap targets at least `40px` to `44px` tall and verify layouts down to `360px` width.
- **Do** respect `prefers-reduced-motion` on every transition and `v-auto-animate` container.

### Don't:
- **Don't** add eyebrow kickers above headings or repetitive 2x2 grids of identical icon-plus-text cards.
- **Don't** load fonts or icons from external CDNs at runtime.
- **Don't** leave default browser selection, scrollbar, or focus ring styling unthemed.
