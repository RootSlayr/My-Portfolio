# ACHIDA redesign checklist

This is the working checklist for redesigning the existing Next.js portfolio as a polished, statically exportable site for `https://achida.net`.

## 0. Source of truth and guardrails

- [ ] Confirm the active Git branch before implementation.
- [ ] Preserve the existing branch changes and do not overwrite unrelated user work.
- [ ] Treat `data_sources/linkedin_content.md` as the source of truth for identity, experience, education, skills, and contact details.
- [ ] Treat `data_sources/codex_agent.md` as the product, content, architecture, and deployment brief.
- [ ] Use `design_skills/` as visual and quality reference material.
- [ ] Do not invent employers, achievements, project outcomes, statistics, publications, or credentials.
- [ ] Keep the scope focused on the portfolio redesign and required Next.js/deployment files.

## 1. Design read and system

- [ ] Design read: personal engineering portfolio and digital garden for recruiters, engineers, and people who know Anirudh, using an editorial technical-lab language.
- [ ] Set design dials: `DESIGN_VARIANCE 7`, `MOTION_INTENSITY 4`, `VISUAL_DENSITY 3`.
- [ ] Choose a restrained near-black, warm off-white, muted grey, and one controlled accent palette.
- [ ] Choose a display/body type pairing that supports long-form readability and a technical mono face for metadata.
- [ ] Use a consistent spacing scale, border/radius rule, focus treatment, and responsive container.
- [ ] Keep the existing Next.js + React foundation; prefer server-rendered components and native CSS where possible.
- [ ] Use motion only for hierarchy, navigation feedback, and restrained reveals; support `prefers-reduced-motion`.
- [ ] Define the visual rules before building components: typography, color, spacing, grids, links, buttons, status labels, and image treatment.

## 2. Audit the current application

- [ ] Inventory current routes, components, assets, metadata, external links, form fields, and section IDs.
- [ ] Map reusable factual content from the current React components into the new content model.
- [ ] Identify existing images that can be retained and mark missing project imagery as replaceable placeholders.
- [ ] Record useful URLs: LinkedIn, GitHub, email, resume, and verified live project links.
- [ ] Check the active package state and existing Playwright setup before changing dependencies.
- [ ] Decide the redesign boundary: evolve the existing Next app while preserving useful public assets, routes, and factual content.

## 3. Next.js foundation

- [ ] Keep Next.js and the existing App Router structure.
- [ ] Configure Next.js static export with `output: "export"` and the `https://achida.net` site URL.
- [ ] Remove or resolve build settings that hide TypeScript errors before production.
- [ ] Keep the build static and free of backend, database, authentication, and unnecessary client JavaScript.
- [ ] Keep dependencies minimal and remove packages made unnecessary by the redesign where safe.

## 4. Content architecture

- [ ] Define typed content collections for `projects`, `writing`, and `lab` entries.
- [ ] Support metadata for title, description, date, tags, status, featured, GitHub, demo, and image.
- [ ] Create a small set of truthful project entries from the existing site and verified source content.
- [ ] Add clearly marked placeholder entries for future writing; do not present placeholders as published articles.
- [ ] Add a small, editable `Currently` data source with Building, Learning, and Thinking about fields.
- [ ] Add lab experiment entries with statuses: `EXPERIMENT`, `BUILDING`, `PAUSED`, and `COMPLETE`.
- [ ] Make adding a project, article, or experiment require one content file rather than component edits.

## 5. Shared Next.js UI

- [ ] Build a reusable page layout with semantic landmarks and consistent container/grid behavior.
- [ ] Build a reusable SEO component supporting title, description, canonical URL, Open Graph, Twitter/X, and optional image.
- [ ] Build simple responsive navigation for ACHIDA, Projects, Writing, Lab, and About, plus configured external links.
- [ ] Build reusable project, writing, lab, status, link, and section-heading components only where repetition justifies them.
- [ ] Add accessible focus states, keyboard behavior, descriptive labels, and reduced-motion fallbacks.
- [ ] Keep navigation on one line at desktop and provide an intentional mobile layout without an oversized menu.

## 6. Pages and information architecture

- [ ] Rebuild `/` as the main ACHIDA landing page with an asymmetric, confident hero.
- [ ] Include the identity: ACHIDA, Anirudh Chidambaram, and Engineer · Builder · Researcher.
- [ ] Use a personal systems statement rather than a generic professional summary.
- [ ] Add homepage sections for Selected Work, Currently, Writing, About preview, and Elsewhere.
- [ ] Add `/about` with the engineering path, interests, building philosophy, current direction, and configured profile links.
- [ ] Add `/projects` index and project detail routes generated from typed local content.
- [ ] Add `/writing` index and article routes generated from typed local content.
- [ ] Add `/lab` index and experiment detail routes generated from typed local content.
- [ ] Add `/sitemap.xml`, `robots.txt`, and a replaceable favicon/social-preview placeholder.
- [ ] Keep URLs stable and intentional once established.

## 7. Styling and responsive behavior

- [ ] Implement global tokens and typography in CSS with no accidental palette shifts between sections.
- [ ] Design mobile-first layouts for 320px, 375px, 768px, 1024px, 1440px, and large desktop widths.
- [ ] Ensure the hero uses `min-height: 100dvh` only where appropriate and never relies on unstable `100vh` behavior.
- [ ] Use editorial grids, borders, whitespace, and rhythm instead of repetitive card containers.
- [ ] Use real existing images where available, with meaningful alt text and responsive sizing.
- [ ] Ensure no headline, CTA, label, or metadata uses an em dash; use the approved punctuation style consistently.
- [ ] Verify contrast for body text, links, controls, focus rings, status labels, and form fields.
- [ ] Add subtle hover/active transitions and remove or simplify them under reduced-motion preferences.

## 8. Contact and external links

- [ ] Preserve the existing contact field names and order where the form remains.
- [ ] Decide whether the v1 contact form can remain client-only or should be replaced with a reliable email link.
- [ ] Do not expose secrets in client code or commit environment values.
- [ ] Display only configured links for LinkedIn, GitHub, Hugging Face, email, resume, and other profiles.
- [ ] Verify every external link, target behavior, accessible name, and failure/empty state.

## 9. Quality checks

- [ ] Run formatting/type checks and resolve all Next.js/TypeScript errors.
- [ ] Run `npm run build` and confirm the static `dist/` output succeeds.
- [ ] Configure Playwright with the local server and test base URL.
- [ ] Add smoke tests for homepage, About, Projects, Writing, and Lab routes.
- [ ] Test navigation, external links, keyboard focus, mobile navigation, and any contact interaction.
- [ ] Capture screenshots at mobile, tablet, desktop, and wide desktop sizes.
- [ ] Review screenshots for alignment, clipping, wrapping, contrast, rhythm, and visual consistency.
- [ ] Run the design-taste pre-flight: one theme, one accent, consistent shapes, no generic AI visual patterns, purposeful motion, and truthful copy.
- [ ] Check generated HTML for title, description, canonical URL, Open Graph, heading hierarchy, alt text, and sitemap/robots output.
- [ ] Test with reduced motion enabled and confirm the page remains fully usable.

## 10. Production and Hostinger handoff

- [ ] Confirm `npm install`, `npm run dev`, `npm run build`, and `npm run preview` all work from a clean checkout.
- [ ] Confirm the generated `dist/` directory contains the expected routes and assets.
- [ ] Document the final file structure and content-editing workflow in `README.md`.
- [ ] Document the exact Hostinger deployment path: build locally, upload the contents of `dist/` to the domain document root, and verify the domain/SSL configuration.
- [ ] Document how to update projects, writing, lab experiments, metadata, social links, and images.
- [ ] Perform a final production smoke test at `https://achida.net` after deployment.
- [ ] Mark this checklist complete only after the live site and all critical routes have been verified.
