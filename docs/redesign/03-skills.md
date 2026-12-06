# Task 03 — Skills (`v4`, "board" layout) + icons

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/skills-1.png`. Pixel source: `source/skills-variants.cjs` → variant `1` and its `CSS` string.

## Owned files
- NEW: `src/modules/skill/variants/v4/SkillsV4.tsx` (and small sub-components in the same folder if you want)
- EDIT: `src/modules/skill/SkillsArea.tsx` (add `if (variant === "v4") return <SkillsV4 />;`)
- EDIT: `src/modules/skill/data/skills.ts` (add the `icon` field for the skills listed below; keep every skill, group, order and `note`)
- NEW: icon files in `public/skill-icons/` (copy only; never overwrite an existing file)
Do not edit `content.ts` or other variants.

## Data rules
`skills.ts` stays the single source: 31 skills, 7 groups, same order. Do not add or remove skills. Never show AWS, CI/CD, Socket.IO, Playwright, TanStack Table, WordPress. Notes shown on tiles: Docker `Practice project`, LLM apps and RAG `Exploring at a basic level`, Scalable PostgreSQL `In progress`.

## Icons (every skill must have one; this consistency is the owner's requirement)
Copy these files from `SPEC/icons/` into `public/skill-icons/` (keep the file names), then set `icon: "/skill-icons/<file>"` in `skills.ts`. Files marked *existing* are already in `public/skill-icons/`.

| Skill | `icon` file | From |
|---|---|---|
| Claude Code | `claude.svg` | `SPEC/icons/brand/` |
| Codex | `terminal.svg` (glass placeholder; owner may swap) | `SPEC/icons/glass/` |
| Spec-driven planning | `document.svg` | `SPEC/icons/glass/` |
| Automated testing | `bug.svg` | `SPEC/icons/glass/` |
| Next.js | `nextJs.png` | existing |
| React | `react.png` | existing |
| Redux | `redux.png` | existing |
| TypeScript | `typescript.png` | existing |
| Tailwind CSS | `tailwind.png` | existing |
| Figma-to-code | `figma.svg` | `SPEC/icons/brand/` |
| React Query | `reactquery.svg` | `SPEC/icons/brand/` |
| Zod | `zod.svg` | `SPEC/icons/brand/` |
| Node.js | `nodedotjs.svg` (**not** `node.png`, it is a wide wordmark) | `SPEC/icons/brand/` |
| Express.js | `expressjsWhite.png` (dark theme; keep `darkIcon` logic if the site toggles themes) | existing |
| REST APIs | `api.svg` | `SPEC/icons/glass/` |
| JWT auth | `jsonwebtokens.svg` (already recoloured pink) | `SPEC/icons/brand/` |
| Role-based access | `team.svg` | `SPEC/icons/glass/` |
| Stripe Checkout | `stripe.svg` | `SPEC/icons/brand/` |
| BullMQ / Redis queues | `redis.svg` (stand-in for BullMQ) | `SPEC/icons/brand/` |
| PostgreSQL | `postgreSQL.png` | existing |
| Prisma | `prismaorm.png` | existing |
| Drizzle | `drizzle.svg` | `SPEC/icons/brand/` |
| MongoDB | `mongodb.png` | existing |
| Mongoose | `mongoose.png` | existing |
| Git & GitHub | `git.svg` (Git logo only) | `SPEC/icons/brand/` |
| Docker | `docker.svg` | `SPEC/icons/brand/` |
| Vitest | `vitest.svg` | `SPEC/icons/brand/` |
| C / C++ | `c-c++.png` | existing |
| Data structures & algorithms | `network.svg` | `SPEC/icons/glass/` |
| LLM apps and RAG | `llm-chip.svg` | `SPEC/icons/glass/` |
| Scalable PostgreSQL | `postgreSQL.png` | existing |

Brand SVGs are from simple-icons (CC0) and are already coloured. Glass icons are the owner's own set. Render `.svg` with `next/image` + `unoptimized` (or an inline `<img>`); never hotlink. If any file in `SPEC/icons` is missing, list it under Open questions and use a neutral lucide icon only for that one skill.

## Layout (section `id="skills"`; reuse the wrapper/anchor the other Skills versions use)
1. **Header**: `.foam-eyebrow` with `content.skills.eyebrow` (`02 — Capabilities`); title `content.skills.title` + ` ` + `content.skills.titleAccent` (`Tech` + accent `Stack`), Space Grotesk 600, **54px**, letter-spacing `-.035em`, line-height 1, margin-top 16px; description `content.skills.description`, 17px, `rgba(244,244,245,.68)`, margin-top 12px.
2. **Board**: CSS grid, 12 columns, gap 14px, margin-top 26px (below `lg`: 1 column; `md`: 2 columns). Each group = one `.foam-card` with padding `20px 22px` (compact cards `18px 20px`). Order and spans:
   - Row 1: **AI-powered workflow** (span 5, tiles in 2 columns, plus a soft glow: an absolutely positioned 240×240 radial gradient `hsl(var(--accent-primary)/.16)` → transparent at the top-right corner, `overflow: hidden`) · **Front end** (span 7, 4 columns)
   - Row 2: **Back end** (span 7, 4 columns) · **Databases** (span 5, 3 columns)
   - Row 3: **Tools** (span 4) · **Foundations** (span 4) · **Learning now** (span 4, `.foam-card--dashed`) — these three use compact tiles that wrap.
3. **Card header** (margin-bottom 12px, flex, gap 8px, centered): mono index `01`–`07` (`.font-ui-mono`, 11px, accent), group name (Space Grotesk 600, 16px, letter-spacing `-.01em`), then the skill count right-aligned (`.font-ui-mono`, 11px, `rgba(244,244,245,.4)`).
4. **Medium tile** (AI workflow, Front end, Back end, Databases): column, `align-items: flex-start`, gap 9px, padding 11px, radius 14px, background `rgba(255,255,255,.04)`, border `1px solid rgba(255,255,255,.06)`. Icon **26px** (object-fit contain) on top, name 12.5px/600 line-height 1.25, optional note 10.5px `rgba(244,244,245,.5)` margin-top -4px. Grid gap between tiles 8px.
5. **Compact tile** (Tools, Foundations, Learning now): row, `align-items: center`, gap 9px, padding `7px 12px 7px 9px`, radius 12px, same background/border as above. Icon **20px**; to its right a column: name 12.5px/500 (no wrap) and, if present, the note under it (10.5px, muted, margin-top 2px). Container: flex-wrap, gap 8px.

## Acceptance checklist
- [ ] `/?skills=v4` renders `SkillsV4`; `base`, `v1`–`v3` unchanged.
- [ ] 31 skills in 7 groups, in `skills.ts` order; every skill shows an icon; notes shown.
- [ ] Tile sizes (26px / 20px icons), spans (5/7, 7/5, 4/4/4) and header details match.
- [ ] Icons copied into `public/skill-icons/` without overwriting existing files; none hotlinked.
- [ ] Only owned files changed. `npx tsc --noEmit` and `npm run lint` pass.
- [ ] Report: visual match vs `reference/skills-1.png` **not verified in a browser**; list stand-in icons (Codex, BullMQ, Git & GitHub).
