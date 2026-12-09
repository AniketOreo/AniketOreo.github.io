---
name: Aniket Oraon portfolio
description: Near-black canvas, one electric yellow that does all the brand work, wide grotesque display type, and two scroll-driven project walk-throughs.
inspiration: ClickHouse-inspired DESIGN.md from VoltAgent/awesome-design-md (MIT), adapted, not copied.
colors:
  canvas: "#0a0a0a"
  surface: "#121212"
  card: "#161616"
  raised: "#1f1f1f"
  hairline: "#262626"
  hairline-strong: "#3a3a3a"
  ink: "#ffffff"
  body: "#cfcfcf"
  muted: "#8f8f8f"
  yellow: "#faff69"
  yellow-press: "#e6eb52"
  on-yellow: "#0a0a0a"
  on-yellow-soft: "#34360f"
typography:
  display: "Archivo 700-800, font-stretch 106-108%, tracking -0.025em to -0.04em"
  body: "Inter 400/500/600, 16px / 1.6"
  mono: "JetBrains Mono 400/500, only for code, commands, stack tags and table row keys"
rounded: { sm: 6px, md: 8px, lg: 12px }
spacing: { section: "clamp(80px, 11vw, 144px)", gutter: "clamp(20px, 4vw, 40px)", wrap: 1240px }
---

# Design

## Colour
Restrained-plus-bands. Everything sits on `canvas` with white ink; `yellow` appears at element scale only for
the primary button, the active pipeline step, the route and a few data highlights, and at page scale as two
full yellow fields: the numbers band under the hero and the contact card. No second accent, no gradients, no glows.
Text on yellow is `on-yellow`; secondary text on yellow is `on-yellow-soft`, never grey.

## Type
Archivo carries every heading at 700 (800 for the band numbers), slightly widened. Inter carries body copy.
Mono is for things that are literally code or data. Headings have no eyebrow labels above them.

## Components
- **Buttons:** primary (yellow), ghost (hairline border), dark (black on yellow). 48px tall, 40px small (44px on touch).
- **Terminal card:** the hero artifact. A real request to the Hybrid RAG Engine with a trace and real eval figures.
- **Tags:** hairline-bordered mono chips for the stack.
- **Lists over cards:** experience, skills and recognition are hairline-separated rows, not card grids.

## Motion
- Hero enters once: headline lines rise from a mask, the trace rows type in, then `cited` stamps yellow.
- **RAG pipeline (wide screens):** the section pins and each scroll step lights the next stage; the rail fills yellow.
- **Delivery route:** the yellow route draws with scroll, the car follows it, events light up, and the sample OTP appears at the door.
- Yellow band widens to full bleed as it enters. Nav shows scroll progress and the current section.
- `prefers-reduced-motion`: nothing pins or draws; every step, event and the full route are shown at rest.
- Content is visible without JavaScript.

## Browser surfaces
Yellow text selection, yellow caret and focus ring, dark scrollbar, tabular numerals in data.
