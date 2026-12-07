> **Use `GOAL.md` as the main prompt.** It adds Playwright verification, removes the "Compare layouts" switcher, and overrides the "no browser" and "sequential only" rules below where they conflict.

# PROMPTS — run the whole redesign with Codex, first to last, without babysitting

`SPEC` = `docs/redesign/` inside the repo. Every design is approved and fully specified; nothing is left to Codex's judgement.

```
SPEC/
  RULES.md          shared rules, design tokens, report format (read before every task)
  00-shell.md       v4 variant, foam background, fonts, shared classes (+ 00b: v4 default for every area)
  01-hero.md        hero (Profile area)
  02-about.md       About
  03-skills.md      Skills + all icons
  04-experience.md  Experience (jobs + side column, certificates)
  05-projects.md    Projects (even grid + hover scroll preview)
  06-contact.md     Contact + footer (email-first)
  07-me.md          /me page ("More about me")
  08-sidebar.md     Profile sidebar (banner + overlapping avatar)
  09-turnaround.md  Project turnaround (new section between Projects and Contact)
  10-logo.md        Logo: ring + S + orbit dot, icon only (navbar, favicon); files in logo/
  PROMPTS.md        this file
  reference/        approved pixel targets: hero-v1, about-a, skills-1, experience-2, projects-1, contact-4, me-1, sidebar-3 (.png, 1920×1080+)
  source/           the exact HTML/CSS that rendered each reference (*-variants.cjs)
  icons/            brand/ (12 svg), glass/ (7 svg), social/ (3 svg)
  assets/           tile.svg (5×5 foam tile), foam-base-bg.svg (original)
```

## How it runs (single session, sequential, one branch)

One Codex session does all tasks **in order on one local branch `redesign/all`**. Sequential on purpose: the machine has low RAM, so no parallel worktrees and no dev server/browser. Each task owns different files (table below), so the order only matters for 00 → 00b first.

| # | Task file | May edit / create | Must not touch |
|---|---|---|---|
| 00 | `00-shell.md` | `src/config/variants.ts`, `VariantSwitcher.tsx`, `VARIANTS.md`, `src/app/layout.tsx`, `src/app/globals.css`, `public/tile.svg` | all else |
| 00b | `00-shell.md` (part 2) | `src/config/variants.ts`, `VARIANTS.md` | all else |
| 01 | `01-hero.md` | `src/modules/home/variants/v4/*` (new), `src/modules/home/ProfileArea.tsx` | all else |
| 02 | `02-about.md` | `src/modules/home/AboutSection/AboutV4.tsx` (new), `AboutArea.tsx` | all else |
| 03 | `03-skills.md` | `src/modules/skill/variants/v4/*` (new), `SkillsArea.tsx`, `skills.ts`, new files in `public/skill-icons/` | all else |
| 04 | `04-experience.md` | `src/modules/experience/variants/v4/*` (new), `ExperienceArea.tsx` | all else |
| 05 | `05-projects.md` | `src/modules/projects/variants/v4/*` (new), `ProjectsArea.tsx` | all else |
| 06 | `06-contact.md` | `src/modules/contact/variants/v4/*` (new), `ContactArea.tsx`, new files in `public/social-icons/`, `src/modules/footer/FooterSection/FooterV4.tsx` (new), `FooterLayout.tsx`, and the one footer line in `src/app/page.tsx` | all else |
| 07 | `07-me.md` | `src/modules/me/variants/v4/*` (new), `MeArea.tsx` | all else |
| 08 | `08-sidebar.md` | `src/modules/shared/components/profile-sidebar/ProfileSidebarV4.tsx` (new), `ProfileSidebar.tsx`, `src/app/me/page.tsx` | all else |
| 09 | `09-turnaround.md` | `src/modules/impact/*` (new), one line in `src/app/page.tsx` | all else |
| 10 | `10-logo.md` | `Logo.tsx`, `DynamicFavicon.tsx`, `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png` (see file) | all else |

`src/config/content.ts` and the navbar are read-only for everyone. Do not delete or rewrite the base, v1, v2, v3 variants.

## Not designed yet
- Nothing pending. Anything not in a task file is NOT to be built.

## Already in the working tree
Task 00 already exists as uncommitted changes on branch `redesign/shell` (`variants.ts`, `VariantSwitcher.tsx`, `VARIANTS.md`, `layout.tsx`, `globals.css`, `public/tile.svg`) plus the untracked `docs/redesign/` folder. Do not redo it: verify it against the acceptance list in `00-shell.md`, fix only what is missing, then commit.

---

## COPY-PASTE PROMPT (give this to one Codex session and leave it)

```
You are implementing an already-approved redesign of the portfolio in D:/personal/portfolio. Work autonomously from the
first task to the last without asking me anything and without waiting for approval. If something is unclear, make the
smallest safe choice, write it under "Open questions" in the report, and continue.

Spec folder: docs/redesign/ (SPEC). Start by reading, in this order: SPEC/PROMPTS.md (this plan and the file-ownership
table), SPEC/RULES.md (hard rules, tokens, report format), then each task file as you reach it. For every task the
reference picture in SPEC/reference/ is the pixel truth and SPEC/source/*.cjs holds the exact HTML/CSS values that
produced it. Never invent facts, copy, numbers, links, icons or layout: copy comes only from src/config/content.ts,
the existing data files and PORTFOLIO-CONTEXT.md; icons only from SPEC/icons and the repo.

Git: you are on branch redesign/shell with uncommitted work. Create the branch redesign/all from the current working
tree (git switch -c redesign/all), commit the existing shell work together with docs/redesign as the first commit
("redesign(00): shell"), then do the tasks strictly in this order, ONE LOCAL COMMIT PER TASK on redesign/all:
00 verify shell (SPEC/00-shell.md) -> 00b (same file, part 2) -> 01 hero -> 02 about -> 03 skills -> 04 experience ->
05 projects -> 06 contact -> 07 me -> 08 sidebar -> 09 turnaround.
Each task edits ONLY the files listed for it in the ownership table. Never push, never merge, never amend or force,
never touch main or portfolio-variants.

Rules for the machine (low RAM): do NOT start a dev server, browser, Playwright or Storybook, and run only one process
at a time. After each task run `npx tsc --noEmit` and `npm run lint`; if either fails, fix your own errors (at most 3
attempts), then commit and note any remaining failure in the report. Apply the vercel-react-best-practices skill when you
write React.

Do not build anything that is not described in a task file.

When all eleven steps are committed, write SPEC/REPORT.md (commit it too) with, per task: files created/changed, tsc and
lint results, the acceptance checklist (done / not done), what was NOT verified in a browser, and open questions. Say
plainly that nothing was compared visually against the reference PNGs, because no browser was run. Then print a short
summary and stop.
```

---

## Optional: run one task alone (same rules, one session each)
```
Implement SPEC/0X-name.md in D:/personal/portfolio on branch redesign/all (all earlier tasks are already committed).
Read SPEC/RULES.md first, then the task file and its reference PNG and source script. Edit only the owned files. Never
invent anything. No dev server or browser. Run `npx tsc --noEmit` and `npm run lint`, commit locally with the message
"redesign(0X): name", and finish with the report format from RULES.md.
```

## After Codex finishes (owner checklist)
1. `git log --oneline` on `redesign/all` should show 10+ commits. Run the app once on the main checkout and compare each section with `reference/*.png` at 1920×1080 (`/`, `/me`).
2. Read `SPEC/REPORT.md` → "Open questions" (likely: Codex/BullMQ stand-in icons, AmbientScene overlays over the foam tile, `profileFacts` chips, project preview images missing for 7 projects).
