> **`GOAL.md` overrides this file where they conflict** (a browser is allowed through Playwright, one at a time; the layout switcher is removed).

# RULES (read before any task)

You are implementing **already-approved designs** for Shakil Ahmmed's portfolio. Nothing here is a suggestion. Do not design, do not invent, do not "improve". If something is missing or contradictory, **stop that item, write it under "Open questions" in your final report, and continue with the rest**.

Repo: `D:/personal/portfolio` (Next.js 15 App Router, React 18, Tailwind, `next/font`). Spec folder: `docs/redesign/` inside the repo (call it `SPEC`).

## Truth sources
1. `SPEC/reference/*.png` — the approved pixel targets, rendered at **1920×1080 with the real sidebar**. Open them. When text and picture disagree, the picture wins; report it.
2. `SPEC/source/*.cjs` — the exact HTML/CSS template strings that produced those PNGs. Read them for pixel values.
3. `D:/personal/portfolio/PORTFOLIO-CONTEXT.md` and `src/config/content.ts` — the only source of facts and copy. **Never invent facts, numbers, claims, job titles or text.** No new copy except what the task file lists verbatim.

## Hard constraints
- Keep the **navbar** exactly as it is. The **profile sidebar** is redesigned only by task 08 (`08-sidebar.md`); no other task touches it.
- Do not change colour/theme CSS variables (`--p-h: 190`, etc.) in `globals.css`. Accent colour = existing `hsl(var(--accent-primary))`.
- Only touch the section your task owns. Experience, Projects, Contact (+ footer), `/me` and the sidebar have their own tasks (04–08).
- Do not delete or rewrite the existing variants (`base`, `v1`, `v2`, `v3`). The new design is added as **`v4`** next to them. Do not delete shared files used elsewhere.
- Do not edit files owned by another task (see the ownership table in `PROMPTS.md`). Need a change in someone else's file? Put it in "Open questions".
- Commits: the owner approved **local commits on the single branch `redesign/all`** (see `PROMPTS.md`), one commit per task. Never push, never merge into `main` or `portfolio-variants`, never amend or force.
- Machine has low RAM. **Do not start dev servers, browsers, Playwright, Storybook.** Verify only with `npx tsc --noEmit`, `npm run lint`, and unit tests if any exist. In the final report list everything that was **not** verified in a browser. Never claim a visual match you did not check.

## Code standards (apply `vercel-react-best-practices`)
- Server components by default; `"use client"` only where needed (the hero bleed hook).
- Direct imports, no barrel files. `next/image` for photos and icons (for `.svg` files use `unoptimized`). No new dependencies.
- Remove dead code/imports in files you touch. No `console.log`. No `&&` with a numeric left side. Early returns over nested ternaries.
- Fonts: Space Grotesk (`font-display`), Inter (`font-sans`), Space Mono (`.font-ui-mono`, added by task 00).
- Responsive: the mockups are the ≥1280px (`xl`, sidebar visible) design. Below that, stack columns, keep spacing, never overflow horizontally. Keep the mobile layout simple; do not redesign it.

## Shared design tokens (task 00 adds these classes; every later task only USES them)
- `.foam-card` — background `rgba(20,20,22,.9)`, border `1px solid rgba(255,255,255,.1)`, radius `20px`. `.foam-card--dashed` — same with `border-style: dashed`.
- `.foam-eyebrow` — mono 12px, uppercase, letter-spacing `.22em`, colour `rgba(244,244,245,.6)`, preceded by a 34px × 1px line `rgba(244,244,245,.5)` and a 12px gap.
- `.font-ui-mono` — `font-family: var(--font-space-mono), ui-monospace, monospace`.
- Text on cards: body `rgba(244,244,245,.68)`; muted `rgba(244,244,245,.5–.6)`; accent `hsl(var(--accent-primary))`.

## Final report format (every task)
1. Files created/changed (paths).
2. Commands run + results (tsc, lint).
3. A checklist: each acceptance item from the task file → done / not done.
4. **Not verified in a browser** (list).
5. Open questions.
