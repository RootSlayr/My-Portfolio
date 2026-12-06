# Portfolio redesign: three-skill workflow

Paste everything below the line into a NEW chat opened in this folder.

---

Redesign my portfolio (achida.net, Next.js, static export) by running three design tools in a fixed order. Read PRODUCT.md first; it is the product truth. Keep content, routes (home, about, projects, lab, writing) and the static export. Do not invent employers, metrics, projects or credentials; use `data_sources/linkedin_content.md` as the content source.

## Roles (so they don't fight)

- **Impeccable** (`/impeccable`) owns the process and every final visual decision. It runs the critique, the direction, the build and the polish, and writes DESIGN.md.
- **UI/UX Pro Max** (`/ui-ux-pro-max`) is the idea and evidence source: style options, palettes, font pairings, UX and accessibility rules. It proposes; it never edits files directly.
- **UI Design Brain** (`UI_design_skill.md` at the repo root, plus `components.md` if present) is the component and pattern reference. Consult it when choosing or building each section's components.

If two tools disagree, Impeccable wins. Say so when it happens.

## Phases

Stop after each phase, summarise in under 10 lines, and wait for my OK before continuing.

### Phase 1: Diagnose (Impeccable)
Run `/impeccable critique` on every page, then list the issues that repeat across pages, ordered by what to fix first. No edits.

### Phase 2: Options (UI/UX Pro Max)
Using PRODUCT.md and the Phase 1 critique, give me 3 distinct visual directions for an "editorial technical lab" identity for a broad engineer/builder/researcher. For each: style name, palette (hex, with contrast checked), display + body + mono font pairing, layout idea, motion level, and the main risk. Keep the existing design dials in `steps.md` in mind (variance 7, motion 4, density 3), and say where you'd deviate. I pick one.

### Phase 3: Direction (Impeccable)
Take my chosen direction and run Impeccable's new-work / shape flow to turn it into a direction contract: tokens (colour, type scale, spacing, radius, focus), page-by-page structure, and what changes versus today. Write DESIGN.md. Show it to me before building.

### Phase 4: Components (UI Design Brain)
For each section (header, hero, projects, experience, skills, writing, contact, footer), look up the matching patterns in UI Design Brain and state which pattern you'll use and why. Reuse the existing shadcn components in `components/ui` where they fit.

### Phase 5: Build (Impeccable)
Implement in this order: global tokens and layout, header/footer, home, then the other pages. Respect `prefers-reduced-motion`. Make sure `npm run build` passes after each page, and fix anything the Impeccable design checks flag.

### Phase 6: Review and polish
1. `/ui-ux-pro-max`: audit the result for accessibility, interaction and responsive problems (check at 400px width).
2. `/impeccable critique` on every page again, then `/impeccable polish` for what remains.
3. Report what changed, what's still weak, and anything you could not verify.

## Rules for the whole run
- Never skip a phase or merge two phases without asking.
- Work on a new git branch; do not touch unrelated files or the deleted `silent-snow-92d2/` files.
- If a skill isn't available in this chat, say so instead of imitating it.
