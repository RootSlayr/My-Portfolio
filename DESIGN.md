---
name: ACHIDA
description: One wiring harness on a loom-black ground, where heat-shrink sleeves print every label, graphite connector plates hold the content, and five colour-coded wires are the layers of one engineer's work.
colors:
  loom: "#151311"
  loom-raised: "#1f1c19"
  sleeve: "#f1eee6"
  plate: "#24211e"
  plate-line: "#3d3833"
  wire-hardware: "#d5372b"
  wire-firmware: "#efc21b"
  wire-backend: "#3a6af0"
  wire-ai: "#27a868"
  wire-contact: "#9a6ae6"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6.4vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.005em"
  hero-name:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "min(18.2cqw, 6rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  statement:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.2rem, 5.6vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.07em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  tag: "3px"
  run-label: "4px"
  plate: "4px"
  sleeve: "6px"
  mail: "8px"
  hero-sleeve: "14px"
spacing:
  gutter: "76px"
  head: "64px"
  pad: "clamp(20px, 4vw, 56px)"
  chapter: "clamp(64px, 8vw, 112px)"
  frame: "1408px"
components:
  tag:
    backgroundColor: "{colors.sleeve}"
    textColor: "{colors.loom}"
    typography: "{typography.title}"
    rounded: "{rounded.tag}"
    padding: "6px 15px"
  tag-current:
    backgroundColor: "{colors.wire-hardware}"
    textColor: "{colors.sleeve}"
  tag-primary:
    backgroundColor: "{colors.wire-hardware}"
    textColor: "{colors.sleeve}"
  sleeve-heading:
    backgroundColor: "{colors.sleeve}"
    textColor: "{colors.loom}"
    typography: "{typography.display}"
    rounded: "{rounded.sleeve}"
    padding: "0.1em 0.32em 0.06em"
  connector-card:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.sleeve}"
    rounded: "{rounded.plate}"
    padding: "24px 26px 22px 37px"
  pinout:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.sleeve}"
    rounded: "{rounded.plate}"
  terminal:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.sleeve}"
    rounded: "{rounded.plate}"
    padding: "16px 18px"
---

# Design System: ACHIDA

## Overview

**Creative North Star: "The Harness Loom"**

The site is one wiring harness: a bundle of colour-coded wires routed through every layer of the work, which the visitor traces end to end. The ground is loom black. Every printed label is a heat-shrink sleeve in off-white. Every container of content is a graphite connector plate that holds sleeve-white text. The five wire colours are not decoration; they are the layer roles (hardware, firmware, backend, AI, contact) and each carries its meaning from the fixed left harness, to the stub behind a heading, to the dot or hole on a pin.

Density is generous and calm: the whole site sits in one centred frame (88rem, hairline edges) with wide single-column chapters separated by hairlines, and one loud object per chapter (a sleeve heading, a connector). Two chapters, the layers and the pivotal moments, are pinned scenes that the scroll scrubs. Type is large, condensed and uppercase wherever it is "printed", quiet Barlow wherever it is read, and mono wherever it is data. Colour appears only as wire: thin, saturated, and always attached to something it routes. The whole page declares `color-scheme: dark`.

Divergence from the direction contract: connectors are graphite plates (#24211e) rather than nylon-grey housings (#e9e5da), and they carry a uniform 4px radius rather than a keyed small/large corner pair. Cream stays on sleeves only. The contract's backend blue (#2a5bd7) and AI green (#1f9156) shipped brighter (#3a6af0, #27a868) so wires read on a dark ground.

**Key Characteristics:**
- One dark ground, one raised band, one graphite plate surface, sleeve white for print, five wire colours used only as wire.
- Headings are sleeves: filled cream plates with a wire stub running back to the left harness.
- Content containers are graphite plates with a 1px plate-line border and sleeve-white text.
- The page is a framed panel: 88rem wide, centred, with 1px hair edges; the harness rides sticky inside it.
- Motion is wire behaviour: wires draw, pins energise, a spine fills with scroll. Entrances run once per element; the two pinned scenes are scrubbed by scroll position.

## Colors

A black ground, one graphite plate surface, cream print, and five wire colours that each own one layer of the work.

### Primary
- **Hardware Red** (wire-hardware): the hardware wire; also the active nav tag and the primary action tag ("Trace the harness", "Open the live project"). The only colour used as a filled button.

### Secondary
- **Firmware Yellow** (wire-firmware): the firmware wire; also the focus ring (3px), text selection and the email hover fill.
- **Backend Blue** (wire-backend): the backend wire.
- **AI Green** (wire-ai): the AI wire.
- **Contact Violet** (wire-contact): the contact wire and the default wire for a heading or card with no layer.

### Neutral
- **Loom Black** (loom): page ground and ink on every cream sleeve.
- **Loom Raised** (loom-raised): alternate chapter band and the gap ring around timeline pins.
- **Sleeve White** (sleeve): text on the ground and on plates (muted to 72% for secondary copy), and the fill of sleeves: headings, nav tags, run labels, date tags, the hero name plate, the loom label and the closing email.
- **Graphite Plate** (plate): fill of every connector: hero connector, pin-out, project cards, terminals, screenshot and portrait mats, and the run end cap.
- **Plate Line** (plate-line): 1px border of every plate and the 1px dividers between pins inside one; also the scrollbar thumb.
- **Hair** (sleeve at 18% alpha): 1px chapter dividers, header underline, the frame edges, the moments spine track.

### Named Rules
**The Wire-Only Rule.** The five wire colours appear only as wire: stubs, runs, pins, pin holes, the harness, a role line, and the small layer tag on a project card. Never as a background fill for a panel and never as body text, with the exceptions of the hardware-red tag and that layer tag.
**The Layer-Meaning Rule.** A wire colour always means its layer. A project, moment or heading takes the colour of its layer field; do not pick a wire colour for looks.
**The Two-Print Rule.** Dark text sits only on sleeve white or on a wire-coloured tag; light text sits only on loom, loom raised or graphite plate. Cream is for printed labels, nav tags and headings, never for a content container.

## Typography

**Display Font:** Barlow Condensed (700, with Arial Narrow fallback), self-hosted
**Body Font:** Barlow (400 and 700, with system-ui fallback), self-hosted
**Label/Mono Font:** JetBrains Mono (variable, 500 in use), self-hosted

**Character:** Condensed bold capitals read as printed sleeve legends; Barlow keeps prose friendly and unfussy; mono carries pin data.

### Hierarchy
- **Display** (700, clamp(2.4rem, 6.4vw, 5.25rem), 0.98): sleeve headings, uppercase. Project story titles scale to name length and are capped at 6rem; display type never exceeds 6rem except the closing email (up to 4.2rem) and the cap of the hero name (6rem).
- **Hero name** (700, min(18.2cqw, 6rem), 0.9): the name plate only; sized by its container, capped at 6rem.
- **Statement** (700, clamp(2.2rem, 5.6vw, 4.6rem), 1): one pull statement, max 20ch (26ch on project pages).
- **Headline** (700, clamp(1.7rem, 3.2vw, 2.5rem), 1.05): moment titles, uppercase.
- **Title** (700, 1.1rem to 2rem, 1): nav tags, run labels, pin links, project card titles (up to 3.2rem), uppercase with 0.04 to 0.08em tracking.
- **Body** (400, 1.0625rem, 1.6): prose; muted copy in 36rem to 44rem columns.
- **Caps line** (Barlow Condensed 700, 0.95 to 1.1rem, 0.08 to 0.1em, uppercase): project kind, moment role, layer tag, story kind, closing small line, "Open story".
- **Label** (mono 500, 0.72 to 0.9rem, 0.04 to 0.06em, uppercase): pin codes (P1 to P5, derived from row index), pin signal names, dates, the hero subtitle, the loom chapter counter, ledger sub-lines.

### Named Rules
**The Printed-Caps Rule.** Barlow Condensed is always bold and always uppercase. Barlow is uppercase nowhere.
**The Pin-Data Rule.** Mono is for pin-out data: codes, signal names, dates, counters and the hero subtitle. It never sets a paragraph or a heading. Roles, kinds and closing lines are Barlow Condensed caps, not mono.

## Layout

The site is a framed panel: `.frame` is centred at min(100%, 88rem) with 1px hair edges drawn as inset shadows, and the fixed 64px (56px on mobile) header spans the full width while its tags align to the same frame. The harness (`.loom`, 76px wide, 36px under 640px) is position: sticky inside the frame, not fixed to the viewport, and all content shifts right of it. Chapters are full-width sections with vertical padding clamp(64px, 8vw, 112px), separated by 1px hair rules, with alternate chapters on the raised band colour. Inner content takes the frame width minus the gutter, with horizontal padding clamp(20px, 4vw, 56px); `--avail` (frame or viewport, minus gutter and padding) sizes project titles to their name length.

The home page runs Harness (hero, one primary action), The signal, The layers, Pivotal moments, Projects. The signal is a two-column chapter (1.05fr / 1fr): the pin-out plate beside the statement and lede; it stacks at 900px. Project stories reuse that two-column signal for "What it is" (pin-out, statement, lede, live-project action) and then run How it works, On screen, Mate with.

The layers and moments chapters are pinned scenes: `.pin-scene` is --steps x 100svh tall (3.4 for layers, 0.62 per moment) and its `.pin-stage` is sticky under the header at the remaining viewport height, content centred. Under prefers-reduced-motion, below 600px of viewport height, and without JavaScript, the scene height is auto, the stage is static, and the content stacks plainly with every wire and entry visible.

Project connectors sit on a 12-column grid: 7/5 then 5/7 spans, the seventh card full width; each card fills its row height (min 14rem) with title, kind, and a footer of "Open story" and a layer tag. Below 900px they stack. The hero is a three-part stage (wires, sleeve, connector) above 1100px; at 1100px and below it stacks, the SVG wires are replaced by a five-stripe bundle bar, and sleeve and connector run full width. Hero wires are measured in px from the rendered sleeve and pin dots, and re-measured on resize and font load. The about page splits 0.8fr/1.2fr and collapses at 900px. Terminal routes run left to right with a wire between plates and turn vertical below 900px. Pin-out rows collapse to one column below 640px; the moments index hides below 900px.

## Elevation & Depth

Depth is mostly tonal: loom black, raised band, then graphite plates and cream sleeves lifting off the dark, outlined by plate-line. Shadows exist only on objects physically "in front": the loom sleeve, the hero sleeve and connector, and a project card on hover or focus. Everything else is flat.

### Shadow Vocabulary
- **Mounted plate** (`box-shadow: 0 18px 40px rgb(0 0 0 / 50%)`): hero sleeve and hero connector.
- **Loom label** (`box-shadow: 0 6px 16px rgb(0 0 0 / 45%)`): the vertical chapter sleeve on the harness.
- **Energised connector** (`box-shadow: 0 0 0 4px var(--wire), 0 18px 36px rgb(0 0 0 / 45%)`): hover and focus on a project connector; the wire colour rings the plate.

### Named Rules
**The Flat-Until-Mounted Rule.** Chapters, text and rules are flat. Only a sleeve or connector that sits over the ground gets a shadow, and a ring of its own wire colour marks interaction.

## Shapes

Small radii throughout. Sleeves are filled cream plates: 3px for tags and date tags, 4px for run labels, 6px for headings, 8px for the closing email, 14px for the hero name plate. Every graphite plate (connectors, pin-out, terminals, mats) is 4px with a 1px plate-line border; there is no keyed or asymmetric corner. Pin holes are drawn as round dots (0.9 to 1.1rem) in pin-outs and the hero connector, and as a wire-coloured column of punched dots on the left edge of project cards. Wires are square-cut bars 6 to 10px thick; hero wires are 10px round-capped strokes; a run ends in a small keyed square (3px radius) in plate colour with the wire colour as an inset ring. Photos sit in a plate mat with a 3px inner radius; the portrait is greyscale.

## Components

### Tags (nav and actions)
- **Shape:** small sleeve (3px radius), cream fill, loom-black Barlow Condensed uppercase, 1.1rem.
- **Current page:** hardware-red fill, sleeve-white text.
- **Primary action:** hardware-red fill (`tag red`), 1.3rem, the only filled-colour button.
- **Hover:** lifts 2px (180ms, ease-out-expo). Focus: 3px firmware-yellow outline, 4px offset.

### Sleeve headings
Cream plate with display type and a wire stub (8px thick, one page-pad long) running left toward the harness, coloured by the section's layer. They slide on from the left once.

### Hero harness
Five wires (10px) enter as one tight bundle (13px apart) at the sleeve's vertical centre, pass behind a cream name plate with a mono subtitle, and curve to land on the dot of each pin of a graphite connector. Pins are links with a coloured dot, a display-caps label and a mono code; hover tints the row with its wire colour at 18%.

### Pin-out plate
Graphite list with a mono pin code (P1 upward, derived from row index), a coloured dot beside a mono signal name, and a display-caps value (or a small Barlow value for long text); 1px plate-line dividers.

### Layer runs
A cream label, a wire, and a keyed square end cap; muted prose beneath. In the pinned layers scene the four runs share one stage; each wire draws left to right in sequence by scroll position and its text rises from 18% to full as its wire completes.

### Pinned moments
One moment at a time on a pinned stage, cross-faded by scroll. Left, a hair-coloured spine (6px) that fills sleeve-white with scroll and a mono index of periods, each with an 18px wire-coloured pin dot, lit from 38% to full as it is reached; right, a cream mono date tag, a display-caps title (up to 4.2rem), a wire-tinted Barlow Condensed role line and muted prose. The index hides below 900px.

### Project connectors
Graphite cards that fill their grid row. Left edge: a wire-coloured column of punched pin holes; on odd cards a wire stub runs out to the left. Content: display-caps title, muted caps kind, then "Open story" with a drawn arrow beside a wire-filled layer tag in loom-black caps. Hover and focus slide the card 6px right and ring it with its wire.

### Wire-route terminals
Project "how it works" as plates in a row, linked by short wires in the layer colour; the route title is set in that wire colour; each plate has a mono number, a display-caps name and a muted line.

### Sticky harness
Five 6px wires in the left gutter, sticky inside the frame under the header, each a track at 40% wire alpha with a bright fill that scales with page scroll, plus a vertical cream sleeve reading the current chapter counter and name in mono.

### Arrows
Drawn SVG arrows (3.2 stroke, square cap), `inline-block`, sized 1em and nudged 0.35em from the text.

### Motion
framer-motion, expo-out easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Hero wires draw in a cascade (1.3s, 0.12s stagger), the name plate wipes open (1s at 0.35s), pins fade in from 1.1s; sleeves slide on 36px; reveals rise 0.8s; flow lane items slide 18px. These entrances run once. The harness fill and moments spine follow scroll through springs (stiffness 110 to 120, damping 28 to 30); the pinned layers and moments scenes are scrubbed by scroll progress routed through a stiffer spring (400, damping 50) so values track the scene range. With reduced motion, a short viewport, or no JavaScript, entrance animation is skipped, scenes stack plainly, and the harness and spine render full.

## Do's and Don'ts

### Do:
- **Do** set every heading as a sleeve (cream plate, loom-black Barlow Condensed uppercase) with a wire stub in the layer colour.
- **Do** put content in graphite plates (plate fill, 1px plate-line border, 4px radius, sleeve-white text).
- **Do** let a wire colour mean its layer, and attach it to a wire, pin, pin hole or role line.
- **Do** keep mono for pin-out data, pin codes, dates, the harness counter and the hero subtitle, at 0.72 to 0.9rem uppercase with tracking.
- **Do** derive pin numbers from row index rather than hard-coding them.
- **Do** keep the 3px firmware-yellow focus ring on every interactive element.
- **Do** run entrance motion once per element, scrub only the two pinned scenes and the harness with scroll, and always provide the stacked fallback for `prefers-reduced-motion`, short viewports and no JavaScript.
- **Do** keep every chapter inside the 88rem frame.

### Don't:
- **Don't** fill panels or buttons with wire colours; the exceptions are the hardware-red action and current-page tag, and the small layer tag on a project card.
- **Don't** put cream on a content container; cream is for sleeves, tags and headings.
- **Don't** add a third surface colour or a gradient (the five-stripe bundle bar under 1100px is the sole multi-colour band), and don't put dark text on the loom ground.
- **Don't** make a grid of equal cards; project connectors vary in span.
- **Don't** set Barlow Condensed in lower case or at regular weight, or Barlow in capitals.
- **Don't** use glyph icons; arrows are drawn SVG.
- **Don't** add small uppercase kicker or eyebrow lines above headings.
- **Don't** set display type above 6rem.
- **Don't** pin a new chapter without the plain stacked fallback; pinning is reserved for the layers and moments scenes.
