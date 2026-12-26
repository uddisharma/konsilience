---
name: Konsilience
description: AI-first engineering studio site. Void-black canvas, one Signal Blue, real product screens as proof.
colors:
  signal-blue: "rgb(26 105 253)"
  signal-blue-strong: "rgb(17 99 251)"
  signal-blue-light: "rgb(94 150 254)"
  signal-blue-hover: "rgb(12 79 203)"
  blue-mid: "rgb(11 47 134)"
  blue-deep: "rgb(3 20 50)"
  blue-ink: "rgb(2 6 21)"
  void: "#000000"
  graphite: "#191918"
  graphite-line: "#3e3e3d"
  ash: "#888886"
  paper: "#f8f7f4"
  white: "#ffffff"
  mist: "#ececef"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.6rem + 2.6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 1rem + 2vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1rem + 1vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 0.95rem + 0.3vw, 1.3rem)"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(0.95rem, 0.9rem + 0.12vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "clamp(0.82rem, 0.8rem + 0.15vw, 1rem)"
    fontWeight: 600
    lineHeight: 1.26
  condensed:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontWeight: 500
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "3rem"
spacing:
  button-y: "18px"
  button-x: "32px"
  section: "clamp(56px, 5.5vw, 110px)"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "18px 32px"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue-hover}"
  button-white:
    backgroundColor: "{colors.mist}"
    textColor: "#111111"
    rounded: "{rounded.full}"
    padding: "18px 32px"
  button-ghost:
    backgroundColor: "{colors.void}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "18px 32px"
  card:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.white}"
    rounded: "{rounded.3xl}"
---

# Design System: Konsilience

## Overview

**Creative North Star: "The Engineering Floor"**

The site is a near-black working floor where one confident blue marks what matters and real product screens do the proving. It should read as a studio that ships, not a brochure. Surfaces stay quiet so the product, the work and the words carry the page.

The system leans on contrast of scale: large fluid headings in semibold Plus Jakarta Sans, restrained muted body text, and generous section spacing. Blue appears on actions, active states and small markers, not as decoration. Motion is authored and calm: headings rise through a mask, sections fade up once, and everything respects reduced-motion.

Confirmed visual rejection: no drawings standing in for real app screens. Gliden and Kitcho show real screens on phones.

**Key Characteristics:**
- Void-black canvas with graphite cards and thin graphite lines.
- One accent, Signal Blue, driven by `--brand-rgb` variables so the whole site can re-theme.
- Pill buttons and large rounded cards (up to 24px).
- Fluid type scale with tight negative tracking on headings.
- Reveal-on-scroll motion with a reduced-motion fallback.

## Colors

A black-first palette with a single blue accent and a warm paper tone for light panels.

### Primary
- **Signal Blue** (rgb(26 105 253)): Primary buttons, active nav, check dots, links. Defined as `--brand-rgb`, so opacity works as `rgb(var(--brand-rgb) / .5)`.
- **Signal Blue Strong** (rgb(17 99 251)): Gradients and outlines, including the blue-outline button.
- **Signal Blue Light** (rgb(94 150 254)): Focus rings, button top edge, glows.
- **Signal Blue Hover** (rgb(12 79 203)): Hover state of primary.

### Secondary
- **Blue Mid** (rgb(11 47 134)), **Blue Deep** (rgb(3 20 50)) and **Blue Ink** (rgb(2 6 21)): gradient stops and tinted dark panels.

### Neutral
- **Void** (#000): Page background.
- **Graphite** (#191918): Cards and raised panels.
- **Graphite Line** (#3e3e3d): Borders and dividers.
- **Ash** (#888886): Muted text and hover borders.
- **Paper** (#f8f7f4): Light panels, such as the header mega menu.
- **Mist** (#ececef): White-button fill.

### Named Rules
**The One Blue Rule.** Signal Blue is the only accent. Use it for action and state, never as a second decorative color.
**The Variable Brand Rule.** Reference the brand through `--brand-*-rgb` variables or `primary` utilities, not hardcoded blue hex.

## Typography

**Display / Body Font:** Plus Jakarta Sans (system-ui fallback). **Condensed:** Barlow Condensed, weights 500 and 600, for occasional compact labels.

### Hierarchy
- **Display** (600, 2.4 to 4.5rem fluid, 1.12, -0.02em): Hero headlines.
- **Headline** (600, 1.8 to 3.25rem, 1.15, -0.02em): Section headings.
- **Title** (400, 1.4 to 2.25rem, 1.35, -0.01em): Sub-section statements.
- **Subtitle** (600, 1.05 to 1.3rem, 1.5): Lead lines.
- **Body** (400, 0.95 to 1.1rem) and **Paragraph** (0.82 to 1rem): Running text.
- **Label** (600, 0.82 to 1rem, 1.26): Buttons and controls.

## Layout

Content sits in `.wrap` (up to 1600px) or `.wrap-sm` (1100px) with side gutters of `clamp(16px, 3.4vw, 48px)`. Sections use `clamp(56px, 5.5vw, 110px)` vertical padding. Horizontal scroll is clipped on `html` and `body` so sticky positioning keeps working. On screens under 1024px, side-sliding reveals become upward slides.

## Elevation & Depth

Mostly flat, with depth from tonal layering: Void page, Graphite cards, Graphite Line borders. Shadows appear only on floating surfaces.

**Shadow Vocabulary:**
- `0 20px 60px rgba(0,0,0,.6)` and `0 30px 80px rgba(0,0,0,.7)`: Large floating panels and device mockups.
- `0 8px 24px -12px rgba(0,0,0,.25)`: Light-panel lift.

## Shapes

Pill buttons (3rem radius) and generous card rounding: 3xl (24px) for primary cards, 2xl (16px) for list items and menu rows, xl (12px) and lg (8px) for small controls. `rounded-full` marks chips, dots and icon buttons.

## Components

### Buttons
Pill-shaped, 18px by 32px padding, semibold label, with a text-swap hover where the label slides out and a duplicate slides in. Variants: **primary** (Signal Blue fill), **white** (Mist fill, #111 text), **outline** (1px white), **ghost** (1px Graphite Line, border brightens on hover) and **blue-outline** (2px Signal Blue). Hover shifts color, active scales to 0.98, focus shows a 2px Signal Blue Light ring with 2px offset.

### Cards
Graphite fill, 24px radius, 1px line border. Floating cards add a deep shadow.

### Navigation
White-text header on black. A mega menu opens as a Paper panel with vertical tabs (16px radius rows; active row tinted with `primary/8` and Signal Blue text) beside a dark featured panel.

### Reveal and heading motion
Headings rise through a line mask (1.1s, ease-out-expo). Sections fade up 40px once. Marquees fade at the edges and pause on hover.

## Do's and Don'ts

### Do:
- **Do** use Signal Blue only for actions, active states and small markers.
- **Do** show real app screens on phones for Gliden and Kitcho.
- **Do** keep contact details and links coming from `site.config.ts`.
- **Do** keep body text at or above 4.5:1 contrast on Void and Graphite; use Ash only for secondary text that still passes.
- **Do** honor `prefers-reduced-motion`; the global fallback already collapses animation.

### Don't:
- **Don't** draw illustrations in place of real product screens.
- **Don't** hardcode blue hex values; use the brand variables.
- **Don't** add a second accent color.
- **Don't** stack cards inside cards.
