# Portfolio fixes (remaining)

Items 1–5 from the 2026-10-17 recruiter-style review were applied on 2026-12-06 (experience, GKC mentions, RestOS/Gemini, certificates, LinkedIn). **Source of truth for every fact:** `D:/personal/get-job/job-applications/portfolio-resources/portfolio-resources.md`. If a fact isn't there, ask Shakil; never invent.

When the two items below are done: delete this file and its line in `CLAUDE.md`.

## 6. Résumé download (should)

`public/resume.pdf` is an older résumé (it also links the old LinkedIn `shakil-ahmmed-501aaa26a`). Once the new résumés are final, replace it with the current one from `D:/personal/get-job/job-applications/resumes/core/`.

## 7. "4+ years" claims (ask Shakil)

The résumé supports "2+ years with US-based companies". These still say "4+ years" and were not in the original list:
- `src/config/content.ts` lines ~21, 54, 147–148 (`yearsHighlight`, hero `yearsValue` feeds the sidebar stat)
- `src/modules/home/AboutSection/ProfileCard.tsx` ("4+ years of experience")

Decide whether to change them (e.g. "2+ years") or keep them if they count study/freelance time.

## 8. Leftover wording (optional)

- `src/config/content.ts:~76` still says "3 companies, SCIC team" in the About text.
- The GKC logo `public/inspiration/gk.png` is now unused and can be deleted. (2026-12-06: Shakil confirmed GKC IT is the SAME employer as SpaceCats Tech and `gk.png` is its logo. This overrides the 2026-11-17 "erase GKC IT" decision. Do NOT delete `gk.png`: use it as the SpaceCats logo.)

## 9. Waiting on Shakil (remind him at the start of each session)

Collected during the 2026-12-06 portfolio interview. Keep these as placeholders, don't invent values.
- X (Twitter) profile URL: none found (not on his public GitHub profile). Keep the X icon hidden or empty until he gives it.
- FixItNow (fix-mate) has no live front-end URL: needed for its card and hover preview.
- Real hotel-operations screenshots: dummy images for now. Replace later. Never link the project.
- Company logos for Radyan-it and CloudGen (SpaceCats uses `gk.png`). Letter badge until he provides them.
- Content Automation: all links allowed (live, repos, video). Its live app header shows a "Checking session" status that never clears (landing page itself loads fine, checked 2026-12-06).
