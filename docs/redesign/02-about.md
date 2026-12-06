# Task 02 — About (`v4`)

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/about-a.png`. Pixel source: `source/about-variants.cjs` → variant `a` and the `CSS` string.

## Owned files
- NEW: `src/modules/home/AboutSection/AboutV4.tsx`
- EDIT: `src/modules/home/AboutSection/AboutArea.tsx` (add: `if (variant === "v4") return <AboutV4 />;` before the existing line; keep the rest)
Do not edit `content.ts`, `AboutVariant.tsx`, `AboutSection.tsx` or others.

## Copy (all from `content.about`, do not change a word)
- Eyebrow: `content.about.eyebrow` = `01 — Who I Am` (the mockup shows `01 — Who I am`; use the `content.ts` string exactly and report if the capitalisation differs).
- Title: `content.about.title` (`My top`) + line break + `content.about.titleAccent` (`3 qualifications`, accent colour) + ` ` + `content.about.titleSuffix` (`include:`).
- Cards: `qualificationOneLabel/One`, `qualificationTwoLabel/Two`, `qualificationThreeLabel/Three`.
- Learning path items from `learningBootcamp`, `learningDatabase`, `learningFocus`, `learningFinished` (see below).

## Layout (width: the normal content column; section `id="about"`, keep the section wrapper/anchor that the other About versions use, including the ghost title via `ParallaxSection` with `content.ghost.about` **only if** the existing wrapper does it by default; otherwise omit and report)
1. **Header**: `.foam-eyebrow` with the eyebrow text, then the title (margin-top 16px): Space Grotesk 600, **54px**, letter-spacing `-.035em`, line-height 1.02, two lines.
2. **Three cards** (margin-top 36px): CSS grid `grid-template-columns: repeat(3, 1fr)`, gap 18px (stack to 1 column below `lg`). Each card = `.foam-card`, padding `26px 24px`:
   - Number circle: 34×34px, `border: 2px solid accent`, radius 50%, number 14px (Space Grotesk 600), margin-bottom 14px.
   - Label: Space Grotesk 600, 20px, accent colour, letter-spacing `-.01em`, margin-bottom 10px.
   - Body: 15.5px, line-height 1.65, `rgba(244,244,245,.68)`.
3. **Learning path card** (margin-top 18px): `.foam-card`, padding `24px 28px`.
   - Mono label `Learning path` (`.font-ui-mono`, 12px, uppercase, letter-spacing `.16em`, `rgba(244,244,245,.55)`). This label is the only new string; it is in the approved design.
   - 2×2 grid (`grid-template-columns: 1fr 1fr`, gap `12px 28px`, margin-top 16px; 1 column below `md`). Each row: flex, space-between, align-center, gap 14px, padding `12px 14px`, radius 14px, background `rgba(255,255,255,.04)`. Left: title 14.5px/600, under it the source 12.5px `rgba(244,244,245,.55)`. Right: status pill (11px, padding `4px 10px`, radius 999px, `1px solid rgba(255,255,255,.15)`, colour `rgba(244,244,245,.75)`).
   - The four rows, in this order, derived from the content strings. Split each string with a small helper in the component file (regex on `^(.*) \((.*)\) — (.*)\.$`); the focus item has a different shape:
     1. `learningBootcamp` → title `Next Level AI-Driven Software Engineering Bootcamp`, source `Programming Hero`, pill `almost done` (amber: colour `#ffc857`, border `rgba(255,200,87,.5)`, bg `rgba(255,200,87,.08)`)
     2. `learningDatabase` → title `Scalable Databases with PostgreSQL`, source `Stack Learner`, pill `in progress` (amber)
     3. `learningFocus` (`Deep-focus study sessions by Fahim Abdullah.`) → title `Deep-focus study sessions`, source `by Fahim Abdullah`, **no pill**
     4. `learningFinished` → title `Data Structures & Algorithms`, source `Phitron, 2026`, pill `completed` (accent: colour accent, border `hsl(var(--accent-primary)/.5)`, bg `hsl(var(--accent-primary)/.15)`)
   - If a string does not match the expected shape, render the full string as the title and no source/pill, and report it.

## Not rendered in v4 (they stay in `content.ts`)
`content.about.profileFacts` chips (the sidebar already shows these facts) — open question for the owner, default: omit.

## Acceptance checklist
- [ ] `/?about=v4` renders `AboutV4`; `base`, `v1`–`v3` unchanged.
- [ ] All copy comes from `content.ts`; nothing invented except the label `Learning path`.
- [ ] Sizes/spacing/colours match the list above.
- [ ] Anchor `#about` still works.
- [ ] Only owned files changed. `npx tsc --noEmit` and `npm run lint` pass.
- [ ] Report: visual match vs `reference/about-a.png` **not verified in a browser**.
