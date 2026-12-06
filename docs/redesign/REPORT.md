# Redesign implementation report

This update records the sidebar and Project turnaround steps. Each was completed on `redesign/all` with a local task commit.

## Task 08 — Sidebar

### Files created or changed

- `src/modules/shared/components/profile-sidebar/ProfileSidebarV4.tsx`
- `src/modules/shared/components/ProfileSidebar.tsx`
- `src/app/me/page.tsx`
- `docs/redesign/verify/sidebar-final.png`

### Commands and results

- TypeScript `--noEmit` check: passed.
- `bun run lint`: passed with no warnings or errors.

### Acceptance checklist

- 340px sidebar at x=260.5, 1080px tall; banner measured 74px: done.
- Avatar is 104px, centered at x=378.5/y=22 when visible; opacity is 0 at the top of `/`, 1 after the hero, and 1 on `/me`: done.
- Five social links share one 40px bar below the location; old stats, proof cards, kicker, and bottom socials are absent: done.
- Seven navigation rows measure 41px each. The active row uses white text and a cyan arrow; other rows show their numbers: done.
- Working-across chips are present. Download Resume is 44px and Get in touch is 42px, pinned at y=962 and y=1016; sidebar has no inner scroll at 1080px: done.
- Navigation click changed the active section and dispatched `sidebar-section-change`: done.
- No horizontal overflow at 1920, 1280, or 390: done (`scrollWidth` 1910, 1270, and 380 respectively).

### Not verified in a browser

- Other browser engines and physical-device rendering were not checked.

### Open questions

- None for this step.

Screenshot: `docs/redesign/verify/sidebar-final.png`.

## Task 09 — Project turnaround

### Files created or changed

- `src/modules/impact/ImpactSection.tsx`
- `src/modules/impact/data/cases.ts`
- `src/app/page.tsx` (section import and render between Projects and Contact)
- `src/modules/contact/variants/v4/ContactV4.tsx` (Contact eyebrow number)
- `docs/redesign/verify/turnaround-final.png`
- `docs/redesign/REPORT.md`

### Commands and results

- TypeScript `--noEmit` check: passed.
- `bun run lint`: passed with no warnings or errors.
- Playwright checks on the local development page: passed for the measurements and interactions below; no console errors, failed requests, or failed asset responses on the final pass.

### Acceptance checklist

- `section#impact` appears once, after Projects and before Contact. The heading is 54px; the eyebrow is `05 — Impact`, and Contact now renders `06 — Contact`: done.
- Copy in the live case data follows `09-turnaround.md`; demo placeholders are absent. With one live case, the selector is hidden as specified: done.
- Compare panel measures 955.5×310px at 1920; its two sides are 476.8px each, the divider is 2px, and the handle is 44px: done.
- Before side uses grayscale and diagonal stripes; After has cyan stats and bullets: done.
- Three How cards measure 309.2px wide with a 14px gap: done.
- Temporary two-case selector check: first tab selected by default; clicking the second case changed selection; ArrowRight and ArrowLeft moved selection and focus. The compare panel remained at the same x/y/width/height (668.5/415.3/955.5/310px). The temporary duplicate case was removed: done.
- No horizontal page overflow at 1920, 1280, or 390 (`scrollWidth` 1910, 1270, and 380). At 390, Before stacks above After and the How cards stack: done.
- Shared parallax and the low-opacity `Impact` ghost remain active. The section inner content changed from y=16/opacity .82 before scroll, to y=8.37/opacity .906 while moving, then y=0/opacity 1 after settling: done.

### Visual comparison notes

- At 1920, the section starts at y=63.9, its heading box at y=134.3, the compare card at y=242.5, and the How row at y=566.5. The compare and How rows sit above the reference because the reference image contains two demo placeholder cards; the approved live behavior hides the selector when there is one real case.
- The `Impact` ghost is present per the owner's earlier instruction to keep the parallax ghost view. The variant 5 mock does not show this watermark.
- The sidebar remains on Profile at `/#impact` because the task explicitly says not to add an Impact sidebar link. The mock shows About active.
- The Next dev server could not fetch Inter, Space Grotesk, or Space Mono from Google Fonts (`EACCES`) and used generated fallback fonts. The structural measurements passed, but this browser capture is not an exact font comparison.

### Not verified in a browser

- A distinct real second case does not exist, so the selector test used a temporary duplicate of the approved case data; a future case's different copy and layout were not verified.
- Other browser engines and physical-device rendering were not checked. No automated pixel-difference comparison was run.

### Open questions

- The spec asks the owner to confirm wording and whether “release” means production or staging.
- The spec leaves an Impact sidebar link for the owner to decide later.
- Exact webfont rendering remains unverified because Google Fonts downloads were denied by the environment.

Screenshot: `docs/redesign/verify/turnaround-final.png`.
