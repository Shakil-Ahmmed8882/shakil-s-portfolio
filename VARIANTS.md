# Portfolio variants

Each area reads its default from [src/config/variants.ts](src/config/variants.ts). The current recruiter-facing combination is `profile=v1`, `about=base`, `skills=v2`, `experience=v3`, `projects=v2`, `contact=v1`, and `me=v1`. A valid query parameter overrides one area for that request, including `base`. The floating **Compare layouts** control appears in development only; query links work in production. The base sections remain available. Change one value in `variants` to set a permanent default.

Plan: keep the original sections as base and route each area independently.
Profile uses editorial, centered and portrait-led hero compositions. About is a separate section with its own layout selection.
Skills uses cards, an index and icon grids.
Experience uses a career-first timeline, an evidence rail and a compact chronology.
Projects uses a regular grid, a featured opening and a horizontal list.
Contact uses a link list, a centered hub and a form-first layout.
The /me page uses a narrative list, alternating chapters and a compact index.

## Profile

**v1 — Editorial introduction.** A large left-aligned role and description lead to the contact actions; proof sits in a narrow right rail. It gives the copy room but has a taller first screen. Preview: `/?profile=v1`.

**v2 — Centered statement.** The role, description and actions are centered above a compact stat strip. It scans quickly on large screens. Preview: `/?profile=v2`.

**v3 — Portrait introduction.** The photo leads a split hero, with the role and proof alongside it. The portrait occupies more of the first screen. Preview: `/?profile=v3`.

Current default: **v1** for recruiter scanning. Base: `/?profile=base`.

## About

The default **base** restores the independent, numbered qualification list shown in the earlier design. Preview: `/#about`.

**v1 — Editorial cards.** A heading and evidence column sit beside three stacked qualification cards. Preview: `/?about=v1#about`.

**v2 — Three-card row.** Qualifications appear in a compact row on larger screens. Preview: `/?about=v2#about`.

**v3 — Bordered sequence.** A cyan guide line connects the stacked qualifications. Preview: `/?about=v3#about`.

## Skills

**v1 — Group cards.** Each skill group is one glass panel with compact chips and learning notes. It is easy to compare groups, but individual skill icons have less emphasis. Preview: `/?skills=v1`.

**v2 — Indexed list.** Groups run as rows with a number, heading and compact skill cells. It uses less visual decoration and makes the breadth of each group clear; the rows become taller on phones. Preview: `/?skills=v2`.

**v3 — Icon gallery.** Each group has its own icon-card grid. It preserves the original icon-card feel and gives every skill equal visibility, at the cost of more page height. Preview: `/?skills=v3`.

Current default: **v2**. Base: `/?skills=base`.

## Experience

**v1 — Career first.** The complete timeline appears before a two-column evidence area for certificates and problem solving. It keeps the career sequence clear, but puts the evidence lower on the page. Preview: `/?experience=v1`.

**v2 — Cards and evidence rail.** Career cards occupy the main column, with certificates and problem-solving links alongside. This makes supporting evidence visible sooner, but the two columns differ in height. Preview: `/?experience=v2`.

**v3 — Compact chronology.** Dates form a left index beside role details; problem solving comes next and certificates follow. This is dense and easy to skim, with less visual separation between jobs. Preview: `/?experience=v3`.

Current default: **v3**. Base: `/?experience=base`.

## Projects

**v1 — Compact grid.** Cards use a regular grid and equal priority. It makes all ten projects browsable, but each description gets a narrower measure on large screens. Preview: `/?projects=v1`.

**v2 — Featured opening.** The first project spans the grid with a horizontal card; the rest stay in pairs. It places company work first, though the first card takes extra vertical space. Preview: `/?projects=v2`.

**v3 — Editorial list.** Every project is a horizontal preview-and-copy row. It accommodates detailed contributions and links, but makes the page longer. Preview: `/?projects=v3`.

Current default: **v2**. Base: `/?projects=base`. Tall screenshots placed in `public/project-previews/<id>.png` are picked up by the manifest generator; missing screenshots use the card image or a project-labelled graphic. Hover and keyboard focus scroll tall previews; touch and reduced-motion settings keep them static.

## Contact

**v1 — Link list.** Direct contact paths sit below the introduction beside the form. It supports quick outreach without hiding the form, but the left column is long. Preview: `/?contact=v1`.

**v2 — Centered contact hub.** The introduction and contact links run across the page above a wide form. It gives each path equal prominence, though the form begins lower down. Preview: `/?contact=v2`.

**v3 — Form first.** The form leads and link tiles sit in a separate right column. It suits visitors ready to write a message, while direct links have less initial weight. Preview: `/?contact=v3`.

Current default: **v1**. Base: `/?contact=base`.

## Learn more about me

**v1 — Narrative list.** The portrait sits left of the opening and the six chapters follow as numbered rows. It reads like a short profile, but has fewer card boundaries. Preview: `/me?me=v1`.

**v2 — Alternating chapters.** A right-side portrait balances the opening; the chapters alternate alignment in broad cards. It feels more personal, but uses more vertical space. Preview: `/me?me=v2`.

**v3 — Compact index.** A left portrait opens the page and the chapters form a three-column card grid. It helps quick scanning, but paragraph widths are narrower. Preview: `/me?me=v3`.

Current default: **v1**. Base: `/me?me=base`.
