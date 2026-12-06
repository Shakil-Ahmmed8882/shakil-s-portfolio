# Portfolio variants

Each area reads its default from [src/config/variants.ts](src/config/variants.ts). The default is `base` in all six areas. A valid query parameter overrides one area for that request. The floating **Compare layouts** control is visible in production builds and changes the current page's sections; selecting a version updates the URL so the preview can be shared. The base sections retain their original layout components and use the corrected shared facts. Change one value in `variants` to set a permanent default.

Plan: keep the original sections as base and route each area independently.
Profile uses editorial, centered and portrait-led compositions.
Skills uses cards, an index and icon grids.
Experience uses a career-first timeline, an evidence rail and a compact chronology.
Projects uses a regular grid, a featured opening and a horizontal list.
Contact uses a link list, a centered hub and a form-first layout.
The /me page uses a narrative list, alternating chapters and a compact index.

## Profile

**v1 — Editorial introduction.** A large left-aligned role and description lead to the contact actions; proof sits in a narrow right rail. About uses a heading column and stacked qualification cards, while the sidebar uses a small horizontal identity. It gives the copy room but has a taller first screen. Preview: `/?profile=v1`.

**v2 — Centered statement.** The role, description and actions are centered above a compact stat strip. About becomes a three-card row and the sidebar portrait becomes square. It scans quickly, though the three About cards become a vertical stack on phones. Preview: `/?profile=v2`.

**v3 — Portrait introduction.** The photo leads a split hero, with the role and proof alongside it. About uses a left border and a sequence of qualifications; the sidebar uses a narrow portrait. The portrait occupies more of the first screen. Preview: `/?profile=v3`.

Recommended: **v1** for recruiter scanning. Base: `/`.

## Skills

**v1 — Group cards.** Each skill group is one glass panel with compact chips and learning notes. It is easy to compare groups, but individual skill icons have less emphasis. Preview: `/?skills=v1`.

**v2 — Indexed list.** Groups run as rows with a number, heading and compact skill cells. It uses less visual decoration and makes the breadth of each group clear; the rows become taller on phones. Preview: `/?skills=v2`.

**v3 — Icon gallery.** Each group has its own icon-card grid. It preserves the original icon-card feel and gives every skill equal visibility, at the cost of more page height. Preview: `/?skills=v3`.

Recommended: **v2**. Base: `/`.

## Experience

**v1 — Career first.** The complete timeline appears before a two-column evidence area for certificates and problem solving. It keeps the career sequence clear, but puts the evidence lower on the page. Preview: `/?experience=v1`.

**v2 — Cards and evidence rail.** Career cards occupy the main column, with certificates and problem-solving links alongside. This makes supporting evidence visible sooner, but the two columns differ in height. Preview: `/?experience=v2`.

**v3 — Compact chronology.** Dates form a left index beside role details; problem solving comes next and certificates follow. This is dense and easy to skim, with less visual separation between jobs. Preview: `/?experience=v3`.

Recommended: **v3**. Base: `/`.

## Projects

**v1 — Compact grid.** Cards use a regular grid and equal priority. It makes all ten projects browsable, but each description gets a narrower measure on large screens. Preview: `/?projects=v1`.

**v2 — Featured opening.** The first project spans the grid with a horizontal card; the rest stay in pairs. It places company work first, though the first card takes extra vertical space. Preview: `/?projects=v2`.

**v3 — Editorial list.** Every project is a horizontal preview-and-copy row. It accommodates detailed contributions and links, but makes the page longer. Preview: `/?projects=v3`.

Recommended: **v2**. Base: `/`. Tall screenshots placed in `public/project-previews/<id>.png` are picked up by the manifest generator; missing screenshots use the card image or a grid. Hover and keyboard focus scroll tall previews; touch and reduced-motion settings keep them static.

## Contact

**v1 — Link list.** Direct contact paths sit below the introduction beside the form. It supports quick outreach without hiding the form, but the left column is long. Preview: `/?contact=v1`.

**v2 — Centered contact hub.** The introduction and contact links run across the page above a wide form. It gives each path equal prominence, though the form begins lower down. Preview: `/?contact=v2`.

**v3 — Form first.** The form leads and link tiles sit in a separate right column. It suits visitors ready to write a message, while direct links have less initial weight. Preview: `/?contact=v3`.

Recommended: **v1**. Base: `/`.

## Learn more about me

**v1 — Narrative list.** The portrait sits left of the opening and the six chapters follow as numbered rows. It reads like a short profile, but has fewer card boundaries. Preview: `/me?me=v1`.

**v2 — Alternating chapters.** A right-side portrait balances the opening; the chapters alternate alignment in broad cards. It feels more personal, but uses more vertical space. Preview: `/me?me=v2`.

**v3 — Compact index.** A left portrait opens the page and the chapters form a three-column card grid. It helps quick scanning, but paragraph widths are narrower. Preview: `/me?me=v3`.

Recommended: **v1**. Base: `/me`.
