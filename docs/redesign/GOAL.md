# GOAL — implement the locked redesign end to end and prove it in the browser (Playwright)

This file is a standing order. It is also the prompt: paste it into Codex as the goal. It overrides `RULES.md` and `PROMPTS.md` wherever they conflict: **a browser IS allowed now, through the connected Playwright tools, one browser and one dev server at a time.** Everything else in `RULES.md` (no inventing, owned files, code standards) still applies.

---

## 0. The goal (read twice)

Implement ALL locked designs in `D:/personal/portfolio` so that every section of the real site looks like its reference picture in `docs/redesign/reference/`, then **verify each section with Playwright against that picture and the measurements below, and keep fixing until it passes**. Do not stop, do not ask me anything, do not wait for approval, do not hand work back. You are finished only when the final checklist in section 6 is fully green with measured evidence, or when a real blocker has survived 5 fix attempts and is written down. "It compiles" is NOT done. "It looks similar" is NOT done.

Also: **the "Compare layouts" switcher (bottom-left corner of the page) must be removed completely.** There is one design now. No layout switching, no query-string variants.

## 1. Truth sources (use nothing else, invent nothing)

| Order | What | Where |
|---|---|---|
| 1 | The locked picture (pixel truth) | `docs/redesign/reference/*.png` |
| 2 | Exact HTML/CSS values that rendered each picture | `docs/redesign/source/*-variants.cjs` (the variant named in the task file + its `CSS` string) |
| 3 | The written spec per section | `docs/redesign/0X-*.md` |
| 4 | Shared rules, tokens, report format | `docs/redesign/RULES.md` |
| 5 | Facts and copy | `src/config/content.ts`, existing data files, `PORTFOLIO-CONTEXT.md` |
| 6 | Icons | `docs/redesign/icons/`, `public/` |

Never invent facts, copy, numbers, links, icons or layout. If a picture and a text disagree, the picture wins; note it in the report. Not designed and NOT to be built: the "Before & After" block.

## 2. Reference table (section → picture → spec → how to capture)

Capture rule for every comparison: Playwright viewport **1920 × (picture height)**, device scale factor 1, then scroll so the section's top edge sits at y = 64 (just under the navbar). The pictures are mock-ups of the same page: the sidebar column is the 340px column starting at x = 261, content starts at x = 669.

| # | Section | Reference picture (size) | Spec | URL |
|---|---|---|---|---|
| 1 | Hero (Profile) | `reference/hero-v1.png` (1920×1080) | `01-hero.md` (+ `source/hero-variants.cjs`, variant v1) | `/` top |
| 2 | About | `reference/about-a.png` (1920×1080) | `02-about.md` (+ `source/about-variants.cjs`, variant a) | `/#about` |
| 3 | Skills | `reference/skills-1.png` (1920×1080) | `03-skills.md` (+ `source/skills-variants.cjs`, variant 1; icons in `docs/redesign/icons`) | `/#skills` |
| 4 | Experience | `reference/experience-2.png` (1920×1500) | `04-experience.md` (+ `source/experience-variants.cjs`, variant 2) | `/#experience` |
| 5 | Projects | `reference/projects-1.png` (1920×2780) | `05-projects.md` (+ `source/projects-variants.cjs`, variant 1) | `/#projects` |
| 6 | Contact + footer | `reference/contact-4.png` (1920×1500) | `06-contact.md` (+ `source/contact-variants.cjs`, variant 4) | `/#contact` |
| 7 | /me | `reference/me-1.png` (1920×1300) | `07-me.md` (+ `source/me-variants.cjs`, variant 1) | `/me` |
| 8 | Sidebar | `reference/sidebar-3.png` (1920×1080) | `08-sidebar.md` (+ `source/sidebar-variants.cjs`, variant 3) | every page, left column |
| 9 | Project turnaround (NEW section between Projects and Contact) | `reference/turnaround-5.png` (1920×1080) | `09-turnaround.md` (+ `source/turnaround-variants.cjs`, variant 5) | `/#impact` |
| 10 | Logo (icon only, no text; navbar + favicon) | `logo/logo-sheet.png` | `10-logo.md` (+ `logo/*.svg`, `logo/*.png`, `logo/favicon.ico`) | navbar, browser tab |
| 0 | Global background | `assets/tile.svg` (5×5 tile) | `00-shell.md` | every page |

## 3. Order of work (strict, one local commit per step on branch `redesign/all`)

0. **Prepare.** You are on `redesign/shell` with uncommitted shell work (Task 00) and an untracked `docs/redesign/`. Run `git switch -c redesign/all`, commit everything as `redesign(00): shell + spec`. Never push, never merge, never amend, never touch `main` or `portfolio-variants`.
1. **Shell + defaults + remove the switcher** (`00-shell.md` incl. part 00b, plus this):
   - Delete the `<VariantSwitcher … />` render from `src/app/page.tsx` and `src/app/me/page.tsx` and delete `src/modules/shared/components/VariantSwitcher.tsx` (nothing else imports it; grep first).
   - `src/config/variants.ts`: every area defaults to `v4`, and `resolveVariants` ignores the query string and always returns the defaults (keep the types so the `*Area.tsx` routers still compile). Update `VARIANTS.md` in one sentence ("single locked design").
   - Playwright check: the text "Compare layouts" and any variant `<select>` do not exist on `/` or `/me`.
2. Hero → 3. About → 4. Skills → 5. Experience → 6. Projects → 7. Contact + footer → 8. /me → 9. Sidebar → 10. Project turnaround (`09-turnaround.md`, a new section: eyebrow `05 — Impact`, Contact becomes `06 — Contact`). For each: read its spec file, reference picture and source script, implement only the owned files listed in `PROMPTS.md`, then run the verification loop (section 4), then commit `redesign(<section>): …`. Last: 11. Logo (`10-logo.md`, icon only, no text next to it; replaces the old cursive S in the navbar and the favicon).
10. **Final pass** (section 6) and write `docs/redesign/REPORT.md`, commit it.

## 4. Verification loop (run after EVERY section, in the browser, until green)

Setup (once): start exactly ONE dev server `npx next dev -p 3000` in the background (never two; if the port is busy, reuse or stop the one you started, never touch other processes). Use ONE Playwright browser, one tab, close extra tabs. After each page capture, close nothing you did not open. Windows machine with low RAM: no parallel anything.

For the section:
1. Open the URL, viewport as in section 2. Inject once: `*{animation:none!important;transition:none!important}` and `[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}` (scroll-reveal effects), scroll slowly to the section, wait ~1 s, take a screenshot.
2. Open the reference picture and your screenshot. Write a numbered list of every visible difference (layout, spacing, sizes, colours, copy, icons, missing/extra elements). Be strict and literal, not forgiving.
3. Run the measurements for that section from the table below with `page.evaluate` (`getBoundingClientRect`, `getComputedStyle`). Tolerance: ±2 px for sizes/gaps, ±8 px for positions. Record the measured values.
4. Fix every difference and every failed measurement, reload, repeat from step 1. Maximum 5 rounds per section. Round 5 still failing → write the exact remaining difference in the report as a blocker and move on; revisit once during the final pass.
5. Also check: no console errors (read the browser console), no failed network requests for your assets (images/icons), `document.scrollingElement.scrollWidth <= innerWidth` at 1920, 1280 and 390 (mobile: single column, no horizontal scroll, nothing overlapping).
6. Only then commit.

### Measurements per section

**Global (every page):** `getComputedStyle(document.body).backgroundImage` contains `/tile.svg` and `backgroundSize` is `auto` (native, never scaled); the tile is visible from the left to the right edge of the viewport (not confined to the 1440px container); no horizontal scroll; no element containing the text `Compare layouts`.

**1 Hero:** `h1` font-size 60px, exactly three lines; description max-width 520px; primary button is `Download Resume` filled accent, `Contact` secondary; chips `Claude Code`, `Codex`, `Figma`, `Git & GitHub`; photo is `/me/me.jpeg`, about 700px wide, its right edge touches the viewport's right edge (bleed, ±2px) with the two fade masks; role chip bottom-right of the photo; content block starts tight under the navbar (top ≤ 140px from the viewport top).

**2 About:** title font-size 54px; the three qualification cards have equal widths (±2px) and gap 18px; the Learning path card spans the full container width and has 4 rows with status pills (`almost done`, `in progress` amber `#ffc857`, `completed`); card radius 20px; copy equals `content.about`.

**3 Skills:** title 54px; exactly 31 skill tiles, **every tile has a rendered icon** (`img` with `naturalWidth > 0` or an inline `svg`), zero broken images; medium tiles icon 26px, compact tiles 20px; 12-column grid gap 14px; groups in order AI-powered workflow, Front end, Back end, Databases, Tools, Foundations, Learning now (the last has a dashed border); notes `Practice project`, `Exploring at a basic level`, `In progress` present.

**4 Experience:** title 54px; two-column grid `1.55fr 1fr` gap 16px; three job cards (SpaceCats Tech with the `gk.png` logo + `current` pill, Radyan-it `R` badge, CloudGen `C` badge); right column has Problem solving (`188`, 3 platform tiles) and Certificates (3 rows with thumbnails); clicking a certificate row opens the existing modal, `Esc` closes it, page scroll is restored.

**5 Projects:** exactly 10 cards in 2 equal columns (±2px), gap 16px, card padding 14px, radius 20px, preview height 190px; each card has a label pill; no anchor with `href="#"` or empty `href`; the 3 real images (ACC, RestOS, HelpTech) render; the other 7 show the placeholder. **Hover test:** hover a card that has a preview image, wait 2 s: the inner image's computed `transform` translateY is no longer 0 and keeps changing (smooth auto-scroll); move the mouse away: it returns to 0. With `prefers-reduced-motion: reduce` emulated, it stays static.

**6 Contact + footer:** title 54px; email card shows the address at 32px; below it a grid `1.4fr 1fr` gap 14px with the form (Name, Email, Message, `Send message`) and the `Elsewhere` card (LinkedIn, Facebook, GitHub rows; no WhatsApp); the form still validates required fields (do not actually send); footer is a one-row card with brand (logo + name), 6 quick links, 4 icon buttons and the bottom copyright line.

**7 /me:** `h1` 54px; hero split grid `1.25fr 1fr` gap 40px; portrait about 380×470, radius 24px, right-aligned; 6 block cards in 3 columns gap 14px (numbers 01–06); closing row with `Say hello`; the sidebar on this page shows the avatar.

**8 Sidebar (check on `/` and `/me`):** `aside` width 340px; banner 74px high with the dotted tile; avatar 104px circle centred; **avatar is hidden (opacity 0) while the hero is on screen and visible (opacity 1) after scrolling past the hero, and always visible on `/me`**; text `Problems solved`, `Years hands-on`, `Current role`, `My approach` and `Digital portfolio` do NOT appear inside the sidebar; five social icons in one bar directly under the location line; exactly 7 nav rows (Profile, About, Skills, Experience, Projects, Contact, More about me), each 41px high, the active one white with an accent arrow, the others show numbers 01–07; `Working across` chips; `Download Resume` (44px) and `Get in touch` (42px) at the bottom; **no social icons at the very bottom**; everything fits 1080px height with no inner scroll; clicking a nav row scrolls to its section and moves the active state.

**9 Project turnaround (`/#impact`, sits between Projects and Contact):** title `Project turnaround.` at 54px, eyebrow `05 — Impact`, Contact eyebrow now `06 — Contact`; `section#impact` exists once; case selector row with one card per case (hidden when only one case; no "Added soon" placeholders on the live site), the first case selected by default (`aria-selected="true"`, cyan border); compare card is two equal columns (±2px), Before side greyscale with diagonal stripes, After side with accent stats, a 2px accent divider with a 44px round handle in the centre; three "how" cards below with gap 14px; clicking another case (when more than one exists; verify by temporarily adding a second case object, then remove it) swaps the card without layout jump and arrow keys move the selection; the copy equals `09-turnaround.md` exactly and contains no other numbers; no horizontal scroll at 390 (Before stacks above After).

## 5. Hard rules

- Only edit the files your section owns (`PROMPTS.md` table) plus the removals listed in step 1. Do not delete or rewrite other variants (`base`, `v1`–`v3`).
- Never commit secrets, never push, never merge, never amend/force.
- Do not install dependencies. Do not start more than one dev server or browser. Stop the dev server you started when everything is finished.
- Do not skip a check because it is hard; do not declare a measurement passed without the measured value in the report.
- If the Playwright tools are not available at all, stop immediately and say exactly that in one sentence (do not fake verification).

## 6. Final checklist (the goal is done only when every line is green with evidence)

- [ ] `npx tsc --noEmit` and `npm run lint` pass.
- [ ] "Compare layouts" / variant switcher gone from `/` and `/me`; `VariantSwitcher.tsx` deleted; query strings change nothing.
- [ ] The new ring-S logo is in the navbar and the favicon, with no text beside it, and the old cursive S is gone (`10-logo.md` acceptance).
- [ ] Sections 1–9 and the project turnaround section each passed their measurements and have a before/after screenshot path in the report.
- [ ] No console errors on `/` and `/me`; no broken images; no horizontal scroll at 1920, 1280, 390.
- [ ] Hover scroll preview, certificate modal, contact-form validation, sidebar avatar rule and nav scrolling all tested.
- [ ] `git log --oneline` on `redesign/all` shows one commit per step; working tree clean.
- [ ] `docs/redesign/REPORT.md` written: per section → files changed, measured values, differences found/fixed per round, remaining blockers, open questions, screenshots saved under `docs/redesign/verify/` (one PNG per section, named `<section>-final.png`).

When all of this is green: print a short summary and stop.
