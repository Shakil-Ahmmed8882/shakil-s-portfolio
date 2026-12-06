# Task 09 — Project turnaround (new section, "case thumbnails + compare slider")

Runs after task 06 (it sits between Projects and Contact). Read `RULES.md`. Target picture: `reference/turnaround-5.png` (1920×1080, locked sidebar included for context). Pixel source: `source/turnaround-variants.cjs` → variant `5` and its `CSS` string (also `slider()` and `howRow()`).

## Owned files
- NEW: `src/modules/impact/ImpactSection.tsx` (client component: selected case state), `src/modules/impact/data/cases.ts` (the data), optional small sub-components in the same folder.
- EDIT: `src/app/page.tsx` — render `<ImpactSection />` between the Projects area and the Contact area. One line only. The section element is `<section id="impact">` using the same section wrapper/padding as its neighbours (`ParallaxSection` or the wrapper the other v4 sections use; keep spacing identical to them).
- No variant system: this section has one design only (do not add it to `variantAreas`).
- Do NOT add a sidebar/navbar link for it yet (open question for the owner).

## Numbering (deliberate difference from the picture)
Eyebrow is `05 — Impact` (the picture shows `06` only because the demo was drawn before the order was decided). Contact's eyebrow becomes `06 — Contact` (edit the string in `content.ts` is NOT allowed: do it in the Contact v4 component from task 06 by changing the number there, or via the existing `content.contact.eyebrow` if you own it — report the exact change).

## Copy (the owner's own words, to be confirmed by him; implement exactly, flag as open question)
- Eyebrow `05 — Impact`; title `Project <accent>turnaround.</accent>` (54px, Space Grotesk 600, letter-spacing -.035em); subtitle `How a stalled hotel operations platform reached release in two months.`
- Case 01 — title `Hotel Operations Platform`, context `Company project · SpaceCats Tech`, thumbnail caption `~12 mo → 2 mo`.
  - Before: big stat `~12 mo` / `without a release`; bullets `About 1 year without a release`, `Many roles and changing requirements`, `Project structure kept shifting`.
  - After: stats `5` / `modules in month one` and `~80%` / `scope in 2 months`; bullets `5 modules released in the first month`, `About 80% of the scope released in 2 months`, `Built with my team, spec-driven and AI-assisted`.
- "How" row (3 cards): `01 Specs first` / `Each module planned on paper before code.`; `02 Small slices` / `Big features split into shippable pieces.`; `03 AI-assisted, human-checked` / `AI tools for speed; we reviewed and tested what shipped.` (the picture says "Claude Code" there; the owner has not named the tool for this project, so use the neutral wording above).
- Put the figures and strings ONLY in `cases.ts` with a comment `// owner to confirm wording and whether "release" means production or staging`. Do not add other numbers, names or claims. Never claim more than this.

## Data shape (one object per case; adding a case = adding one object)
```ts
export type TCase = {
  id: string; title: string; context: string; summary: string; // summary = thumbnail caption
  before: { big: string; label: string; bullets: string[] };
  after: { stats: { value: string; label: string }[]; bullets: string[] };
  how: { title: string; body: string }[];
};
export const cases: TCase[] = [ /* case 01 */ ];
```
The placeholders "Next case · Added soon" in the picture are demo-only: **never render placeholders on the live site.**

## Layout (see picture)
1. Header block as above.
2. **Case selector row** (margin-top 30px): `grid-template-columns: repeat(3, 1fr)`; gap 14px; only rendered when `cases.length > 1` (one card per case, as many columns as `min(cases.length, 3)`, extra cases wrap). Card = `.foam-card`, padding 14px 16px. Selected card: border `rgba(23,201,240,.4)` + `box-shadow: 0 0 0 1px rgba(23,201,240,.15)`. Inside: mini bar (height 34px, two halves, gap 4px, radius 8px: left `repeating-linear-gradient(135deg, rgba(255,255,255,.07) 0 6px, rgba(255,255,255,.02) 6px 12px)`, right `linear-gradient(90deg, rgba(23,201,240,.25), #17c9f0)`), then title (Space Grotesk 15px/600, margin-top 12px) with the case number in mono accent on the right, then `summary` in mono 9.5px uppercase.
3. **Compare card** (margin-top 14px; `.foam-card`, padding 0, `overflow: hidden`, 2 equal columns, min-height 310px): left = Before (padding 28px, diagonal-stripe background `repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 10px, transparent 10px 20px)`, `filter: saturate(0)`), pill `Before` (grey `#8a8f98`), big stat 44px Space Grotesk 600 (colour `rgba(244,244,245,.8)`), label 12.5px, bullets with grey dots. Right = After (padding 28px 28px 28px 42px, `radial-gradient(90% 90% at 100% 0%, rgba(23,201,240,.14), transparent 70%)`), pill `After` (accent), stats 44px accent with 30px gap, bullets with accent dots. Centre divider: 2px accent line with glow `0 0 14px #17c9f0`, and a 44px round handle (`#0d0e11`, 2px accent border, `⇆` in accent). The handle/divider are decorative (no dragging).
4. **How row** (margin-top 14px, 3 columns, gap 14px): `.foam-card`, padding 18px 20px: mono number in accent, title 16px/600, body 13px muted.
5. Pills: mono 10px, uppercase, letter-spacing .14em, padding 4px 11px, radius 999px, 1px border + 18% tint of their colour.

## Behaviour
- Default selected case = index 0 (open on first load). Clicking a card selects it and swaps the compare card and how row instantly (no layout jump: keep the compare card min-height). Selector cards are `<button role="tab">` inside a `role="tablist"`; the compare card is `role="tabpanel"`; arrow keys move selection; `aria-selected` set. Respect `prefers-reduced-motion` (no animation at all is fine).
- Mobile: selector becomes a horizontal scroll row or stacks; compare card stacks Before above After; no horizontal page scroll.
