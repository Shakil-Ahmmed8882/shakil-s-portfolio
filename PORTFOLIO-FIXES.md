# Portfolio fixes (pending)

Created 2026-10-17 from a recruiter-style review. The live site (shakil8882-portfolio.vercel.app) contradicts Shakil's résumé. Recruiters click both, and a mismatch reads as fabricated history. **Source of truth for every fact:** `D:/personal/job-applications/portfolio-resources/portfolio-resources.md`. If a fact isn't there, ask Shakil; never invent.

How to run: open a Claude Code session in this repo and say "apply PORTFOLIO-FIXES.md". Afterwards: typecheck, lint, check the pages in the browser, then delete this file and its line in `CLAUDE.md`.

---

## 1. Experience section: wrong companies and dates (must)

**File:** `src/modules/experience/data/experiences.ts` (`experiences` array)

**Now:** GKC IT 2024–Present (1+ yr) · CloudGen 2023–2024 · Radian IT 2022–2023

**Expected (matches résumé):**
- **SpaceCats Tech**: Front-End Developer · Mar 2025 – Present · Oro Valley, Arizona, US (Remote) · `isCurrent: true`
  - Production Next.js / React / TypeScript apps on REST APIs for a US hospitality client
  - Largest front-end contributor to a multi-role hotel operations platform (role-based access, scheduling, vendor bidding)
  - Works with designers, tech lead, PM & QA in a fully remote Scrum team
- **Radyan-it Inc**: Full-Stack Developer · Aug 2024 – Jan 2025 · Irving, Texas, US (Remote)
  - Job-seeker platform: Next.js front end + Express.js / MongoDB REST APIs (résumé upload, NID verification, job matching), Google & email auth, database schema design
- **CloudGen**: Front-End Developer · Feb 2024 – Jul 2024 · Dhaka
  - Responsive UIs in Next.js / Tailwind / TypeScript from Figma designs, REST API integration

Also replace the logo (`/inspiration/gk.png`) with SpaceCats', or remove it.

## 2. Every other "GKC IT" mention (must)

| File | Line now | Change to |
|---|---|---|
| `src/config/content.ts:93` | "Three companies. One year at GKC IT. Consistent delivery." | e.g. "Three companies. 2+ years with US-based teams." |
| `src/modules/home/AboutSection/ProfileCard.tsx:24` | "1+ yr at GKC IT — Frontend" | "Front-End Developer at SpaceCats Tech" |
| `src/modules/shared/components/ProfileSidebar.tsx:28` | "1+ yr at GKC IT (Frontend)" | "SpaceCats Tech (Front-End)" |
| `src/modules/shared/components/ProfileSidebar.tsx:105` | "1+ year production experience at GKC IT. Currently focusing on AI agents. RAG systems, …" | Use SpaceCats. ⚠️ **Ask Shakil** whether "AI agents, RAG systems, LLM context engineering" is true; keep only what he confirms. |
| `src/github/readme.md:17,29` (GitHub profile README draft) | "4+ years … at GKC IT" | "2+ years with US-based companies … at SpaceCats Tech". "4+ years" is not supported. |

After editing, search the whole repo for `GKC` and confirm there are 0 hits.

## 3. RestOS still advertises Gemini AI (must)

**File:** `src/modules/projects/data/projects.ts` (lines ~17 and ~26)
- Remove "blogs with Gemini AI descriptions" from the description and `"Gemini AI"` from the stack. The feature was removed from the product.

## 4. Certificates (must)

**File:** `src/modules/experience/data/experiences.ts` (`certificates` array)
- **DSA `href` is wrong.** It points to the Level 1 certificate (`1JNev6H…`). Replace it with https://drive.google.com/file/d/1BRj4CYjqmeVRTTY0BXUOTXVWQbHRPp7m/view (public, checked 2026-10-17).
- **DSA detail:** it's a *Certificate of Recognition for an outstanding result* (2026), not just completion. Suggested: "Certificate of Recognition for an outstanding result in Phitron's Data Structures & Algorithms course (2026)."
- **SCIC detail:** "Highest mark" is **wrong**, so remove it (Shakil, 2026-10-17). The certificate itself lists JavaScript, HTML, CSS, React. Suggested: "Year-long course (2023): JavaScript, HTML, CSS, React, plus a Scrum team project." Don't use the word "SCIC".
- **Next Level detail:** use the certificate's own list. Suggested: "Full-stack track (2024): TypeScript, Node, Express, React, Redux, Next.js, SQL, PostgreSQL, Prisma, MongoDB, Mongoose."

## 5. LinkedIn link (must)

All LinkedIn links on the site must point to https://www.linkedin.com/in/shakil--ahmmed/ (the live profile).

## 6. Résumé download (should)

`public/resume.pdf` is an older résumé. Once the new résumés are final, replace it with the current one from `D:/personal/job-applications/resumes/`.
