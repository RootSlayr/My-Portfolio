# Build ACHIDA — Anirudh Chidambaram's Personal Engineering Website

You are a senior product designer, UX designer, creative developer, and Astro engineer.

I want you to design and build a **high-quality personal website for Anirudh Chidambaram**, hosted at:

**https://achida.net**

The website is not intended to be a generic developer portfolio or a template-looking résumé site.

It should feel like a **personal engineering laboratory / digital garden / professional identity** belonging to someone who builds things, experiments with technology, thinks deeply about systems, and writes.

The site should be memorable without being gimmicky.

---

## 1. Identity

Name:

**Anirudh Chidambaram**

Brand:

**ACHIDA**

Domain:

**achida.net**

Primary identity:

**Engineer · Builder · Researcher**

Areas of interest include:

* Artificial Intelligence
* Machine Learning
* Software Engineering
* Backend Systems
* Robotics
* Embedded Systems
* Computer Vision
* Edge AI
* Distributed / Cloud Systems
* Technical experimentation
* Writing and ideas

Do NOT portray me as only an "AI engineer" or only a "web developer."

My interests are deliberately broad and interdisciplinary.

The website should communicate:

> "This person builds things and understands how they work."

rather than:

> "This person knows a list of technologies."

---

# 2. Overall design philosophy

The site should be:

* Minimal
* Technical
* Intelligent
* Personal
* Slightly experimental
* Editorial
* Fast
* Highly readable
* Professional enough for recruiters
* Interesting enough for engineers

Avoid the typical:

* developer portfolio template
* giant gradient hero
* excessive glassmorphism
* floating 3D objects
* stock illustrations
* generic AI imagery
* "Hi, I'm a passionate developer 👋"
* endless skill badges
* progress bars
* fake terminal animations
* excessive animations
* meaningless statistics

Do not make it look like a SaaS landing page.

Do not make it look like a university résumé.

Do not make it look like a Tailwind template.

It should feel **designed**, not decorated.

---

# 3. Desired visual character

Take inspiration from the intersection of:

* technical journals
* modern architecture
* engineering notebooks
* research labs
* editorial magazines
* brutalist/minimal web design
* high-end personal websites

The visual language should have a strong sense of typography, spacing, hierarchy and rhythm.

Use a restrained color palette.

Prefer:

* off-white / warm white
* near-black
* subtle grey
* one restrained accent color

The accent should be used sparingly.

Typography is extremely important.

Use one excellent display/heading typeface and one highly readable body typeface, or a carefully selected single family with multiple weights.

The website should look excellent on both a 4K monitor and a phone.

---

# 4. Homepage concept

The homepage should immediately establish the identity.

Hero:

# ACHIDA

**Anirudh Chidambaram**

**Engineer · Builder · Researcher**

Then a short statement with personality.

Do NOT use a generic professional summary.

Use something closer to:

> I build systems — sometimes in software, sometimes at the edge, sometimes in the physical world.

You may improve this wording if you can create something stronger.

The hero should feel confident but not arrogant.

Include clear links to:

* Projects
* Writing
* About
* GitHub
* LinkedIn

Do not put every possible link in the hero.

---

# 5. Homepage sections

Design the homepage around these sections.

## A. Selected Work

Show 3–5 substantial projects.

Each project should communicate:

* project name
* what it does
* why it exists
* technologies
* my contribution
* outcome / interesting technical challenge

Potential projects/content include:

### CloudDetect

Computer vision / YOLO / OpenCV / Flask / Docker / Kubernetes / cloud deployment.

### Agentic AI / Oracle

LLMs / RAG / agents / local models / AI systems.

### PETris

ASP.NET MVC / SQL / application architecture.

### Embedded / Robotics work

Electrical engineering + robotics + software.

Do not invent project details.

Create a content structure that makes it easy for me to replace placeholder information later.

---

## B. Currently

Create a small "Currently" section.

This should feel like a living personal website rather than a static résumé.

Possible categories:

**Building**

What I am currently developing.

**Learning**

Technologies/concepts I'm currently exploring.

**Thinking about**

Ideas/questions that currently interest me.

This section should be easy to update.

---

## C. Writing

Create a writing section.

It should support:

* technical articles
* project writeups
* engineering notes
* experiments
* personal essays

Examples of possible future topics:

* Running useful AI models at the edge
* What makes a small language model useful?
* Designing wilderness-awareness AI
* AMD GPUs for local AI
* Building systems for constrained hardware
* Lessons from robotics and embedded systems
* Engineering notes

Do not populate fake articles pretending they already exist.

Use realistic placeholder content clearly marked as placeholder.

---

## D. About

Create an About page that is substantially more interesting than a résumé.

It should explain:

* who Anirudh is
* engineering background
* interests
* philosophy of building
* current direction
* links to professional profiles

Do not invent achievements, employers, degrees, awards or statistics.

Where information is unavailable, create placeholders.

---

## E. Elsewhere

A simple section linking to:

* LinkedIn
* GitHub
* Hugging Face
* Email

Potentially:

* Resume
* Google Scholar
* other professional profiles

Only display links that are actually provided/configured.

---

# 6. Add a "lab" concept

I want the website to have a place for experiments that aren't necessarily polished projects.

Create:

**/lab**

This is important.

The lab can contain:

* prototypes
* AI experiments
* visual experiments
* tiny tools
* hardware experiments
* strange ideas
* unfinished projects

This makes the site feel like an engineer's workspace rather than a résumé.

Each experiment should have:

* title
* date
* short description
* status
* technologies
* optional GitHub/demo link

Possible statuses:

`EXPERIMENT`
`BUILDING`
`PAUSED`
`COMPLETE`

---

# 7. Writing / content architecture

Use Astro's current content collection/content architecture where appropriate.

Projects, writing and lab experiments should be data-driven rather than hard-coded into the homepage.

For example:

src/content/
├── projects/
├── writing/
└── lab/

Each entry should support metadata such as:

* title
* description
* date
* tags
* status
* featured
* github
* demo
* image

Use Markdown/MDX where appropriate.

The goal is that adding a new project should require creating one content file rather than modifying multiple components.

---

# 8. Navigation

Keep navigation extremely simple.

Suggested:

**ACHIDA**

Projects
Writing
Lab
About

And a small external-links area:

GitHub
LinkedIn

Navigation should work beautifully on mobile.

No giant hamburger menu unless genuinely necessary.

---

# 9. Interactions

Use interaction deliberately.

Astro supports modern view transitions, so use them where they improve the experience rather than adding animation everywhere.

Possible interactions:

* subtle page transitions
* project cards with restrained hover states
* elegant image reveals
* subtle underline/position transitions
* progressive content reveals

Animations should be:

* fast
* subtle
* purposeful

Respect:

`prefers-reduced-motion`

Do not create animations that interfere with reading or navigation.

---

# 10. Technical architecture

Use:

**Astro + TypeScript**

Prefer Astro components and CSS.

Do NOT introduce React unless there is a genuine reason.

Do NOT introduce a backend.

Do NOT introduce a database.

Do NOT introduce authentication.

The initial website must be deployable as a static Astro site.

Hostinger will host the generated `dist/` output.

Astro's static output is therefore the default target.

Architecture should remain compatible with eventually adding server-side functionality if required, but do not over-engineer v1.

---

# 11. Performance

Performance is a first-class requirement.

Aim for:

* minimal JavaScript
* optimized images
* responsive images
* lazy loading where appropriate
* minimal dependencies
* no unnecessary client-side framework
* semantic HTML
* excellent Core Web Vitals
* fast first render

Do not sacrifice performance for visual effects.

Astro's server-first architecture should be used to keep the site lightweight.

---

# 12. Accessibility

Build the site properly.

Requirements:

* semantic HTML
* keyboard navigation
* visible focus states
* sufficient contrast
* descriptive link text
* alt text
* correct heading hierarchy
* accessible mobile navigation
* reduced-motion support
* accessible transitions

Do not treat accessibility as an afterthought.

---

# 13. SEO

Implement a reusable SEO component/layout.

Every page should support:

* unique `<title>`
* meta description
* canonical URL
* Open Graph metadata
* Twitter/X metadata
* favicon
* appropriate semantic structure

Create:

`/sitemap.xml`

and appropriate robots configuration.

Use:

**https://achida.net**

as the canonical domain.

Do not invent social preview images; create a sensible placeholder that I can replace later.

---

# 14. Professional discoverability

The website should work as a complement to LinkedIn and GitHub.

The site should NOT duplicate my résumé line-for-line.

Instead:

LinkedIn = professional history

GitHub = code

ACHIDA.NET = **the complete picture**

The website should make it easy for someone discovering me through LinkedIn, GitHub or Google to understand:

1. who I am
2. what I build
3. what I think about
4. what I am currently exploring
5. how to contact me

---

# 15. Content honesty

This is extremely important.

Never fabricate:

* jobs
* companies
* awards
* publications
* project results
* statistics
* clients
* users
* performance numbers
* credentials

If information isn't provided, use clearly marked placeholders.

The site must represent a real person, not a fictional résumé.

---

# 16. Code quality

Use:

* clean component boundaries
* reusable layouts
* reusable components
* sensible TypeScript
* accessible HTML
* clean CSS
* meaningful naming
* no unnecessary abstractions

Avoid creating dozens of tiny components for trivial markup.

Keep the project understandable to a human developer.

Include comments only where they genuinely explain something non-obvious.

---

# 17. Responsive design

Design mobile-first.

Breakpoints should be based on content rather than arbitrary device sizes.

The site should look intentional at:

* 320px
* 375px
* 768px
* 1024px
* 1440px
* large desktop displays

Do not simply shrink the desktop design.

---

# 18. File structure

Start with a clean structure similar to:

src/
├── components/
├── content/
│   ├── projects/
│   ├── writing/
│   └── lab/
├── layouts/
├── pages/
│   ├── index.astro
│   ├── about/
│   ├── projects/
│   ├── writing/
│   └── lab/
├── styles/
└── utils/

public/
├── images/
├── fonts/
└── favicon.svg

Adapt this structure if Astro's current best practices suggest something better.

---

# 19. Development requirements

Create the complete initial project.

Include:

* package.json
* Astro configuration
* TypeScript configuration
* layouts
* components
* pages
* content schemas
* example content
* global styles
* responsive styles
* SEO
* sitemap
* favicon placeholder
* README

The project must work with:

npm install

npm run dev

npm run build

npm run preview

The production build must succeed without errors.

---

# 20. Important design constraint

Do NOT immediately start writing code.

First think through the visual identity and information architecture.

Then implement.

The final result should feel like someone intentionally designed **ACHIDA** as a personal brand.

I would rather have:

**a simple, distinctive, beautifully typeset website**

than:

**a technically impressive website full of unnecessary effects.**

---

# 21. Desired emotional response

When a recruiter opens the site:

> "This person is serious and technically competent."

When an engineer opens it:

> "Interesting. I want to see what they've built."

When someone who knows me opens it:

> "Yeah, this actually feels like Anirudh."

That is the goal.

Build for those three reactions simultaneously.

---

# 22. Final implementation instruction

Build the first complete version now.

Do not ask me to choose between ten templates.

Make strong design decisions yourself.

If something is unspecified, choose the option that best supports:

**clarity + personality + technical credibility + longevity + performance.**

Use modern Astro practices appropriate to the current version of Astro.

Do not use obsolete Astro APIs simply because an old tutorial does.

At the end, provide:

1. the complete project
2. the file structure
3. setup commands
4. development commands
5. production build command
6. exact steps for deploying the static `dist/` output to Hostinger
7. a short explanation of the design decisions

The website should be ready for me to replace placeholder content with my real projects and publish.
