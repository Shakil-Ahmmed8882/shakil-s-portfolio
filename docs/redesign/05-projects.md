# Task 05 — Projects (`v4`, "even grid" layout + hover scroll preview)

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/projects-1.png`. Pixel source: `source/projects-variants.cjs` → variant `1` and its `CSS` string.

## Owned files
- NEW: `src/modules/projects/variants/v4/ProjectsV4.tsx` (+ small sub-components in the same folder)
- EDIT: `src/modules/projects/ProjectsArea.tsx` (one `v4` branch)
Keep `data/projects.ts` as the only source: 10 projects, same order, labels and facts (see `PORTFOLIO-CONTEXT.md` §5.6). Never invent facts or links.

## Layout
- Header: eyebrow `04 — Selected Work`, 54px title `Featured <accent>projects.</accent>`, one-line description `Company, client, personal and course work, each labelled honestly.` (put the strings in `content.ts` only if they are not already there).
- Grid: 2 columns, gap 16px. Each card (`.foam-card`, padding 14px, gap 14px): preview area (height 190px, radius 14px, 1px border) → title (Space Grotesk 19px/600) + label pill (right) → description (13.5px, clamped to 3 lines) → contribution line in accent (12.5px) → up to 4 tech chips (`+N` for the rest) → link buttons pinned to the bottom.
- Links: the first available link is the filled primary pill, others outlined. Order: Live, Demo, Video, Code (repo), Server (serverRepo), API. Render only the links that exist. Never render a dead `#` link.
- Label pill: accent style; `In development` uses amber `#ffc857` and the card has a dashed border.

## Preview + hover scroll (required)
- Preview source order: `/project-previews/<id>.png` if listed in `previews.ts`, else `image`, else the placeholder (dark tinted tile with three window dots, project initials in accent and the mono caption `Preview coming soon`, or `In development`).
- While a card is hovered or focused, a tall full-page screenshot scrolls smoothly top to bottom inside the preview area (eased `translateY`, about 6–10 s), pauses and resets on leave. Respect `prefers-reduced-motion` (static first screen). Touch: static image. Must not break when a file is missing.
- Today only `acc`, `rest-os` and `help-tech` have real images; the other seven use the placeholder. The owner will add real screenshots later.

## Mobile
Single column, same card.
