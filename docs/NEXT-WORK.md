# NEXT-WORK — assignment brief checklist and what is left

Written 2026-12-07. Read by Claude (via `CLAUDE.md`) and Codex (via `AGENTS.md`) at the start of every session.
**At the start of a session, tell Shakil in 2–3 lines which items below are still open, then ask what he wants to do. Do not start work on your own.**

Source: the portfolio assignment brief (12 requirements + "hosted, live link must work, otherwise 0").
Facts and copy still come only from `PORTFOLIO-CONTEXT.md` and `src/config/content.ts`. Never invent them.

## Status of the 12 requirements

| # | Requirement | Status | What to do |
|---|---|---|---|
| 1 | Responsive navbar, access to every section | Done | Do not touch. Re-check at mobile widths during the final pass. |
| 2 | Designation + professional photo | Done | Do not touch. |
| 3 | Résumé download button in hero | Done (`/resume.pdf`, button "Download Resume") | Do not touch. Final pass: confirm the file downloads on the live site. |
| 4 | Social links | Done | Do not touch. X/Twitter has no URL yet (see `PORTFOLIO-CONTEXT.md` §3). |
| 5 | About me (journey, work he enjoys, hobbies/interests, personality) | Done, content captured | **Do not change this content without asking Shakil first.** If a change is needed, ask him questions first, then edit. |
| 6 | Skills, visual and categorised | Done | Do not touch. |
| 7 | Education | **Not needed. Skip.** | Do not add an Education section. |
| 8 | Experience | Done | Do not touch. |
| 9 | Projects (3+ cards, name, image, details button, details view) | **Cards done. Details view is OPEN.** | See "Task A" below. |
| 10 | Contact (email, phone, WhatsApp) | Done | Do not touch. |
| 11 | Footer | Done | Verify only (see "Task B"). |
| 12 | Responsive, clean UI on all devices | Not fully verified | See "Task B". |
| — | Live hosted link works | Not re-checked | See "Task C". |

## Task A — Project details drawer (open)

Today each project card has link pills (Live, Demo, Video, Code, Server, API) but **no "View details" button and no details view**. The brief needs both.

**Decision (Shakil, 2026-12-07): the details open in a drawer, not a new page.**
- Each project card gets a **"View details"** button.
- Clicking it opens a drawer that **slides up from the bottom and fills the full screen** (bottom → top). Not a half-screen side drawer, not a centred modal, not a new route.
- A clearly visible **close button**. Esc also closes it. It slides back down on close.
- Respect `prefers-reduced-motion` (no slide, just appear).

**Drawer content (per the brief):**
1. Project name, label pill and preview image
2. Main technology stack (all of `tech`, not the 4-chip card limit)
3. Brief description (+ the `contribution` line)
4. Live project link
5. GitHub repository link(s)
6. **Challenges faced** while building it
7. **Potential improvements / future plans**

**Data gap — ask Shakil, do not invent.** `src/modules/projects/data/projects.ts` (`TProject`) has no `challenges` or `improvements` fields, and `PORTFOLIO-CONTEXT.md` has no such text. Plan:
- Add optional `challenges?: string[]` and `improvements?: string[]` to `TProject`.
- **Ask Shakil, one project at a time, for the real challenges and future plans** (10 projects). Write only what he says. A section with no data is hidden, never filled with generic text.
- Hotel Operations Platform and Thakiba are private and have no links: the drawer must work without any link and keep the "Do not mention private data" rules from `PORTFOLIO-CONTEXT.md` §5.6.
- Open question for Shakil: the brief says "GitHub repository link (only client)". Confirm the meaning (probably: show the repo link only when one exists, and for client work only if he is allowed to share it). Default until he answers: show `repo` / `serverRepo` only when set, as today.

**Implementation notes**
- Reuse the existing modal pattern in `src/modules/experience/ExperienceTimelineSection/CertificateModal.tsx`: `createPortal`, `role="dialog"` + `aria-modal`, focus the close button on open, Tab focus trap, Esc to close, restore focus on close, `document.body.style.overflow = "hidden"`, and dispatch `portfolio-modal-scroll` (`"stop"` / `"start"`) so Lenis smooth scroll pauses.
- Card link pills must not trigger the drawer (keep `target="_blank"` links working). Only the "View details" button opens it.
- Keep it in the v4 projects files (`src/modules/projects/variants/v4/`); new component for the drawer next to `ProjectsV4.tsx`. Update `docs/redesign/05-projects.md` with the new button and drawer.
- No new dependencies. No colour, font or theme-variable changes (`--p-h: 190`; Inter / Space Grotesk / default mono only).
- Scroll inside the drawer when the content is taller than the screen. The close button stays reachable (sticky header).

## Task B — Footer and responsive verification (open)

Verify only. Fix only what is broken, and report each fix.
- Widths: 320, 375, 414, 768, 1024, 1280, 1920. No horizontal scroll, nothing clipped or overlapping.
- Check: navbar (menu opens, every section reachable), hero (photo + résumé + social buttons), About, Skills, Experience, Projects grid, the new drawer, Contact form, footer.
- Footer: links wrap on mobile, icon buttons stay tappable (≥ 36px), copyright line does not overflow.
- Runtime checks follow the global rule: main checkout only, one dev server / browser at a time, never inside a worktree. Say plainly what was **not** verified in a browser.

## Task C — Hosting (open)

The submission is scored 0 if the live link is broken.
- Live URL: https://shakil8882-portfolio.vercel.app
- Branch `redesign/all` is not merged or pushed. **Ask Shakil before any push or merge.** Do not deploy on your own.
- After he approves a deploy: open the live URL, click through every section, download the résumé, open a project drawer, send nothing through the contact form unless he asks.

## Rules for any session working from this file
- Work one task at a time, in order A → B → C, unless Shakil says otherwise.
- Do not touch anything marked "Do not touch". Do not "improve" finished sections.
- Anything that needs new facts (challenges, future plans, About changes): **ask Shakil first.**
- Do not commit or push unless he asks. When he does, local commits on `redesign/all` only.
- When a task is finished, update its row/section here (status + date) so the next session starts correctly.
