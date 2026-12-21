# PORTFOLIO-CONTEXT.md

## Current approved copy update (2026-12-22)

The owner approved the Phase 6 hero, new Selected Work section, and the three About qualifications. These scoped approvals supersede earlier hero positioning, CTA, About copy and four featured-project entries in this document. Read `src/config/content.ts` and `src/modules/projects/data/projects.ts` for their exact approved copy. Do not revert the new headline or three-year hands-on framing to an older AI-powered title or 3+ wording. Current title is Full-Stack Developer; AI is an active workflow and value proposition. Keep the mobile avatar above the intro, the desktop visual identity and existing designer assets, and no new theme or dependencies. Use the approved Full-Stack PDF served at `/resume.pdf`. The new Selected Work section comes after the hero, uses the four approved projects, and links to the existing full project grid; a complete project-detail experience is pending later approval.

The new About copy is intentionally concise, keeps Shakil's phrasing, uses bold emphasis for the agreed evidence and qualifications, and excludes solved problem counts/ratings from the learning list (those belong in credentials). Keep the four approved Selected Work descriptions and explicit InHouse confidentiality and Thakiba in-development status. No employer repository, live or demo link. Do not use older ownership or unsupported endpoint/test/adoption figures in new copy. Do not extend these approvals to the remaining sections, case-study detail drawer, or production deployment.


Single source of truth for rebuilding Shakil Ahmmed's portfolio (`shakil8882-portfolio.vercel.app`).
Written 2026-12-06 from a long interview with Shakil. Follow the tasks in section 10 **in order**, one at a time.

## 0. How to use this file

- Every fact on the site must come from this file. If something is not here, **do not invent it**: leave a clearly marked placeholder and list it in your final report.
- Tags: `[CONFIRMED]` code + Shakil, `[STATED]` Shakil's own word, `[PLACEHOLDER]` value still missing, `[REVIEW]` Shakil must approve it.
- Tone: **straightforward and honest. No showing off, no inflating small things, no unnecessary claims.** Plain verbs (built, designed, shipped). No superlatives.
- Project rule from `CLAUDE.md`: facts about jobs, projects and certificates must match this file. Never invent them.
- Do not commit or push. Shakil reviews first.
- Verify with typecheck and lint. Do not start long-running dev servers unless Shakil asks.

## 1. Goal and audience

- Goal: a portfolio that positions Shakil as an **AI-powered full-stack developer** so a recruiter gets a clear picture in seconds and wants to contact him.
- Audience: mostly **recruiters**; also founders, CTOs and freelance clients (US-heavy).
- What a visitor should do next, in priority order: download the résumé, message on LinkedIn / email.
- Context: AI-driven layoffs are happening. The portfolio must show a developer who owns the whole software lifecycle (planning, building, testing, shipping) and uses AI tools deliberately, with honest proof.

## 2. Positioning (use exactly)

- **Title:** `AI-Powered Full-Stack Developer | Spec-Driven Planning & Execution, Automated Testing · High-Velocity Shipping`
  - This is his LinkedIn headline. Do **not** append a language list ("Next.js, Node.js, TypeScript"). Languages are not the message in the AI era; they stay in the Skills section.
- **Years:** `3+ years hands-on experience`. Never "4+", never "20+ projects". The narrower "2+ years with US-based companies" is true but belongs on résumés only.
- **Honest full-stack framing:** he is a full-stack developer. At SpaceCats Tech his work is front-end only. His backend experience comes from Radyan-it (Express.js + MongoDB) and from client and personal projects. Never claim backend work at SpaceCats. Do not make a point of it either; just keep every project label accurate.
- **AI-powered, stated plainly** `[STATED]`:
  - Uses Claude Code daily in a structured, spec-driven workflow, including performance fixes at work.
  - Plans with written specs, reviews and tests what AI produces (typecheck, lint, unit tests, E2E tests on his own backend).
  - Completed a paid Agentic Engineering course (AI Engineering, 2026).
  - Do **not** claim measured speed-ups or any number. Do not list raw tooling jargon (no "MCP servers", "hooks", "skills", "worktrees") on public pages. Say the big names only: **Claude Code, Codex, Figma, Git & GitHub**.

## 3. Identity and contact

- Name: **Shakil Ahmmed** (never "Md").
- Location: Chittagong, Bangladesh. Remote.
- Email: shakilahmmed8882@gmail.com
- WhatsApp: **+880 1306-264331** — a personal number, never shown or linked publicly on the site.
- LinkedIn: https://www.linkedin.com/in/shakil--ahmmed/
- GitHub: https://github.com/Shakil-Ahmmed8882
- Facebook: https://web.facebook.com/shakil.ahmmed.206406
- X (Twitter): `[PLACEHOLDER]` no URL yet. Keep the icon in the data with an empty `href`; the UI already hides items without an `href`. Shakil will add it later.
- **Contact links to show: LinkedIn, Facebook, GitHub, Email (X when it exists).** No WhatsApp link anywhere on the public site (personal number, misuse risk). Do **not** put Codeforces or LeetCode in contact links. Order is Codex's choice (suggest LinkedIn, Email first).
- The existing contact form (`/api/contact`, Nodemailer) stays as is.
- Résumé download: serve `D:/personal/get-job/job-applications/resumes/core/Fullstack-Developer.pdf` **unchanged** (copy it over `public/resume.pdf`).
- Never mention working hours, availability or time zones.

## 4. Existing design that must stay

- Colour: cyan accent via CSS variables in `src/app/globals.css` (`--p-h: 190`). **Do not change any colour or theme variable.** Dark and light mode both keep working.
- Keep exactly as they are: `ParallaxSection`, parallax gallery hero background, `AmbientScene`, smooth scroll (Lenis), `ClickRipple`, spotlight cursor, magnetic buttons, scroll-reveal animations, the profile sidebar shell, the existing glass-card look.
- Typography, layout, spacing, positioning and cleanliness are what the variants may change.
- Fonts already loaded: Inter (sans) and Space Grotesk (display).
- Optional icon source: `D:/personal/video-creation/video-editing-new/assets/icons/glass/` has 64 cyan/teal glass SVGs (ai-agent, api, brain, bug, chart, code, container, database, laptop, lightbulb, lightning, rocket, team, terminal, user and more). Copy **only the ones you use** into `public/icons/glass/`. Do not hotlink.

## 5. Section by section content

Site sections (sidebar order): **Profile** (Hero + About), **Skills**, **Experience** (timeline + certificates + problem-solving), **Projects**, **Contact**. Plus a new route **Learn more about me** (section 6).

### 5.1 Profile (Hero + About + sidebar card)

- Role line: AI-Powered Full-Stack Developer (title in section 2).
- Hero stats (replace the old ones): `3+` Years hands-on, `188` Problems solved (Codeforces 114, CodeChef 39, LeetCode 35). Remove "20+ projects shipped" everywhere, including `content.hero.projectsValue`, the sidebar stats and `ProfileCard`.
- Location line: `Chittagong, Bangladesh · Remote`.
- Hero description (draft, tighten the wording but keep these facts): 3+ years building web apps across front end and back end. Currently a Front-End Developer at SpaceCats Tech on production Next.js apps for a US hospitality client; builds full-stack products (APIs, databases, payments) on his own and client projects. Works spec-first with Claude Code and Codex.
- Buttons: "Download Resume", "Contact" (keep existing behaviour).
- `ProfileCard` bullet list, replace with: `3+ years hands-on experience` · `Front-End Developer at SpaceCats Tech` · `Complete Web Development, year-long course` · `Full-Stack track, 10+ technologies` · `Data Structures & Algorithms, Certificate of Recognition` · `Problem solver, 188 solved`.
- Site metadata: title `Shakil Ahmmed - AI-Powered Full-Stack Developer`; description: `AI-powered full-stack developer with 3+ years of hands-on experience building web applications.`
- Footer tagline and `yearsHighlight`: use "3+ years". Delete every "4+ years" string.
- About section "3 qualifications" (keep the structure, fix the content):
  1. Communication & Collaboration `[STATED]`: works daily with designers, a tech lead, PM and QA in a remote Scrum team; guides new front-end teammates and interns; has talked with 1,000+ people on global platforms (Clubhouse, HelloTalk, Duolingo) `[REVIEW]`. Keep "worked across 3 companies, SCIC team, project clients and active developer networks" (owner decision 2026-12-07).
  2. Problem Breakdown: thinks on paper, splits large features into small pieces, believes clarity is the key.
  3. Continuous Learning: see section 5.8.
- Never write "Team Lead" as a title.

### 5.2 Skills

Current grid has 12 icon cards (`src/modules/skill/data/skills.ts`). Keep all of them and **group** them. Never remove an existing skill.

| Group | Skills |
|---|---|
| AI-powered workflow | Claude Code, Codex, spec-driven planning, automated testing |
| Front end | Next.js, React, Redux, TypeScript, Tailwind CSS, Figma-to-code, React Query, Zod |
| Back end | Node.js, Express.js, REST APIs, JWT auth, role-based access, Stripe Checkout, BullMQ / Redis queues |
| Databases | PostgreSQL, Prisma, Drizzle, MongoDB, Mongoose |
| Tools | Git & GitHub, Docker (practiced and deployed in a practice project, not production), Vitest |
| Foundations | C / C++, data structures & algorithms |
| Learning now | LLM apps and RAG, scalable PostgreSQL |

- Do **not** show AWS or CI/CD yet (still learning, not approved for display).
- Do **not** list Socket.IO, Playwright, TanStack Table, WordPress, migrations or mobile apps.
- Existing icons live in `public/skill-icons/`. For skills without an icon use a lucide icon or a glass SVG (section 4).
- Skills description line (draft): "The tools I plan, build, test and ship with."

### 5.3 Experience (timeline)

Use the existing data in `src/modules/experience/data/experiences.ts` as the base. Dates and facts:

1. **SpaceCats Tech**, Front-End Developer, Mar 2025 - present, Oro Valley, Arizona, US (remote). Current job.
   - Logo: `public/inspiration/gk.png`. **GKC IT is the same employer** as SpaceCats Tech and that "GK" logo is its logo. Display the name **SpaceCats Tech**; do not delete the logo.
   - Production Next.js / React / TypeScript apps on REST APIs for a US hospitality client.
   - Largest front-end contributor (about 46% of the code) on a multi-role hotel operations platform: role-based access, scheduling, attendance, supplies, vendor bidding.
   - Works with designers, tech lead, PM and QA in a fully remote Scrum team.
   - Guides new front-end teammates and interns; shapes front-end decisions with senior engineers (informal, no title).
   - Uses spec-driven, AI-assisted development with Claude Code daily.
   - **Front-end only.** No backend work here.
2. **Radyan-it Inc**, Full-Stack Developer, Aug 2024 - Jan 2025, Irving, Texas, US (remote).
   - Job-seeker platform: Next.js front end plus Express.js / MongoDB REST APIs (résumé upload, NID verification, job matching), Google and email auth, database schema design. Keep it short (about 6 months).
3. **CloudGen**, Front-End Developer, Feb 2024 - Jul 2024, Dhaka.
   - Responsive UIs in Next.js / Tailwind / TypeScript from Figma designs, REST API integration.
- No logos for Radyan-it and CloudGen: show a small cyan letter badge instead.
- Never write "GKC IT" as a separate employer, "Radian IT", or any other company.
- Never mention a salary, working hours or the client's private details.

### 5.4 Certificates (opens in a modal, no new tab)

Three certificates. Clicking a certificate opens an **in-page modal** and the visitor never leaves the site.

| Title | Issuer | Year | Covers | Drive link |
|---|---|---|---|---|
| Complete Web Development | Programming Hero | 2023 | JavaScript, HTML, CSS, React, plus a Scrum team project (year-long course) | https://drive.google.com/file/d/1JNev6H-oxd4XH_4-jBEhMqp-oLIe0nYg/view |
| Next Level Web Development (Full-Stack) | Programming Hero | 2024 | TypeScript, Node, Express, React, Redux, Next.js, SQL, PostgreSQL, Prisma, MongoDB, Mongoose | https://drive.google.com/file/d/1_OxsqKyjaLEWYio8MzAOW24KcEaFlWlC/view |
| Data Structures & Algorithms, Certificate of Recognition | Phitron | 2026 | Recognition for an outstanding result in the course | https://drive.google.com/file/d/1BRj4CYjqmeVRTTY0BXUOTXVWQbHRPp7m/view |

- Modal: embed the Drive preview (`.../view` replaced by `.../preview`) in an iframe, with a local thumbnail fallback (`public/inspiration/webdev-l1.jpg`, `next-level.jpg`, `phitron.png`) and an "Open original" text link. Close with Esc, backdrop click and a close button; trap focus; lock page scroll; keep Lenis working after close.
- All three Drive previews were verified to load (HTTP 200, `/preview` exists).
- Never use the word **SCIC**, never say "highest mark". Keep the data array easy to extend: a new certificate (for example the AI-driven bootcamp, when it is finished) must be one added object.
- Optional small "Training & workshops" list under the certificates, **labelled as training, not certificates, no modal** `[REVIEW]`: Agentic Engineering (AI Engineering, 2026); Stack Learner workshops 2025 (OOP, React design patterns, design systems, roles & permissions, DSA); Next Level AI-Driven Software Engineering Bootcamp (Programming Hero, almost done).

### 5.5 Problem solving (stays in Experience)

- 188 problems solved: Codeforces 114, CodeChef 39 (2★), LeetCode 35. Links to the three profiles stay **here**, not in Contact.
  - https://codeforces.com/profile/shakilahmmed8882
  - https://www.codechef.com/users/shakil_8882
  - https://leetcode.com/u/shakilahmmed8882/
- Shakil said "200+" and "contests". The confirmed total is **188**, so show 188 exactly. Do not claim contest counts or ratings other than CodeChef 2★.

### 5.6 Projects

Keep the card style (glass card, tilt, tags). Plan Pixel is **removed**. Each card has an honest label: `Company project`, `Client project`, `Personal project`, `Course project` or `In development`. Default order below `[REVIEW]`.

**Hover scroll preview (new, required):** while a card is hovered or focused, a tall full-page screenshot inside the preview area auto-scrolls from top to bottom (slow eased `translateY`, about 6-10 seconds), pauses and resets on leave. Respect `prefers-reduced-motion` (static first screen). Touch: tap-hold not needed, show the static image. Images live at `public/project-previews/<id>.png`; if a file is missing, fall back to the existing `image` or the `grid-pattern`. Shakil/Claude will capture the real screenshots later, so the component must not break without them.

| # | Project | Label | What it is (facts only) | Links |
|---|---|---|---|---|
| 1 | **Metro Hospitality** (guest check-in and stay portal + direct-booking site) | Company project | Guests check in online, manage their stay and buy add-ons. Built: check-in v2 (stepper, document verification, e-signature), maintenance requests with camera upload, add-on store (co-built), payment layouts, late-payment rules, coupon and discount engine, checkout price details. One combined card `[REVIEW]`. | Live https://metrohospitality.com/ · Demo https://drive.google.com/file/d/1P-GyjhCCrO1MCd4NiAH9nNTJgigzZLpX/view?usp=sharing · no code |
| 2 | **OurOwn** (community platform) | Company project | Feeds with reactions, comments and threaded replies, communities, events, jobs, housing, marketplace, reels. About 73% of the front-end commits. | Live https://www.joinourown.com/feeds · Demo https://drive.google.com/file/d/1i2dkNFcBWePpNbm-PrElLRHSzKtLSLhp/view?usp=sharing · no code |
| 3 | **Hotel Operations Platform** | Company project | Multi-role internal ops app: scheduling, attendance, tasks, supplies, role-based access, vendor bidding (hotel side and vendor portal), AI assistant widget (**UI only**). Largest front-end contributor (about 46%). | **No link at all.** Private. Use dummy screenshots now; Shakil replaces them later. |
| 4 | **T-Food** | Client project | Multi-restaurant ordering platform. Built from scratch, backend and frontend, about 70-80% of the launched version, with one teammate. Role-based auth for admin, customer and shop owner; orders, menus, dashboards, analytics, points system. Launched for a client. | Live https://tfoodbd.com · https://github.com/Shakil-Ahmmed8882/tfood-client · https://github.com/Shakil-Ahmmed8882/tfood-server |
| 5 | **Content Automation** | Personal project (solo) | Write a post once, publish to LinkedIn and a Facebook Page through a BullMQ + Redis queue with retries. About 54 endpoints, AES-256-GCM token encryption, 12 E2E tests. | Live https://content-automation-frontend-ten.vercel.app · Video https://www.youtube.com/watch?v=rs4ySp01_gM · https://github.com/Shakil-Ahmmed8882/content-automation-frontend · https://github.com/Shakil-Ahmmed8882/content-automation-backend |
| 6 | **RestOS** | Personal project (solo) | Restaurant management: menu, ordering, role-based admin, order tracking, analytics. About 90 routes across 15 modules, Express + MongoDB. Payments sandbox only. | Live https://rest-os-client.vercel.app/ · https://github.com/Shakil-Ahmmed8882/RestOS · https://github.com/Shakil-Ahmmed8882/RestOs-server |
| 7 | **ACC** | Client project | Brand site with catalog, auth and admin area. Main contributor in a 3-person team (261 commits). | Live https://acc1952.com · https://github.com/Shakil-Ahmmed8882/acc-project |
| 8 | **FixItNow** | Course project (solo) | Technician booking app with admin, customer and technician dashboards. About 35 endpoints, booking status flow, Stripe Checkout + webhook, Zod validation. | Live front end `[PLACEHOLDER]` (none yet; keep field empty) · https://github.com/Shakil-Ahmmed8882/fix-mate-frontend · https://github.com/Shakil-Ahmmed8882/fix-mate · API https://fixmate-backend-hazel.vercel.app |
| 9 | **HelpTech** | Course project (solo) | Tech tips community: rich-text posts, upvotes, comments, following, premium content, JWT auth. | Live https://help-tech-client.vercel.app/ · https://github.com/Shakil-Ahmmed8882/HelpTech-frontend- · https://github.com/Shakil-Ahmmed8882/HelpTech-backend |
| 10 | **Thakiba** | In development (private partnership project) | A multi-tenant booking product, built with a partner. Keep the description vague. Not launched. | **No link.** Dummy screenshots. Do not mention stack details, credentials, hotels or any private data. |

Project rules:
- Team work is never "solo". Course work is never "client work". Staging is not production.
- Do not call every hotel-platform module live (vendor, reporting, supplies and attendance are on staging; only tasks, schedule and staff are in production).
- Do not claim: multi-tenant architecture built from scratch at work, a permission-management UI, an audit module, backend work at the job, shipped chat at work, Stripe subscriptions or billing, migrations, DevOps / CI/CD.
- **RestOS must never mention AI or Gemini** (removed). Current `projects.ts` tech list is front-end only; keep it and add backend tags (Express, MongoDB, Mongoose, Cloudinary, SSLCommerz sandbox). Delete any Gemini mention.
- Cards with no `live` must not render a dead "#" link: remove the `href="#"` fallback in the card anchor for those.
- Keep contribution lines short and factual (for example "About 73% of front-end commits"). No hype.

### 5.7 Contact

- Show LinkedIn, Facebook, GitHub, Email; X appears only once its URL exists. No WhatsApp (personal number, never public).
- Keep the contact form and its copy. Update the sidebar socials in `src/modules/shared/data/socials.ts`: no WhatsApp entry (personal number, never public), keep X with an empty `href`.
- Contact copy (draft): short, friendly, one sentence about what he can help with (full-stack web apps, production front ends, AI-assisted delivery).

### 5.8 Learning now (About section and "Learn more about me")

- LLM applications and RAG: **exploring, basic level.** He has **not** built a RAG demo yet. Never claim a RAG demo, RAG systems, AI agents or LLM context engineering as expertise. Honest wording: "exploring LLMs and RAG, heading toward AI engineering".
- Next Level AI-Driven Software Engineering Bootcamp (Programming Hero): almost done.
- Scalable Databases with PostgreSQL (Stack Learner): in progress.
- Deep-focus study sessions by Fahim Abdullah: keep this line `[REVIEW]`.
- Finished: Data Structures & Algorithms (Phitron, 2026).
- Learning list (owner decision 2026-12-07, replaces the old removal): Phitron Machine Learning (3rd semester), Next-Level AI-driven Software Engineering Bootcamp, Anthropic academic courses, deep-focus sessions by Fahim Abdullah. Show no status flags ("almost done", "in progress", "completed"). Course links will be supplied by the owner; `content.about.learning[].href` is empty until then.
- Ghost watermark titles are removed from every section (owner decision 2026-12-07); parallax stays.

## 6. New route: "Learn more about me"

- URL: `/me` (Next.js App Router, `src/app/me/page.tsx`). Link to it from the sidebar and navbar without breaking the existing section anchors. Same cyan theme, same animation language, ghost watermark title included.
- **Shakil does not want an empty page and does not want to think much about it.** Build a **full first draft**. Use the context pack below and discover good sections yourself. Invent *structure, layout and ideas*, never facts. Mark everything you are unsure about with a small `Draft - review` note in a markdown file `ME-PAGE-REVIEW.md` (list each block and its source), not on the page itself.
- Suggested sections (you may add or reorder): How I work · The AI-powered way I build · What I'm learning now · How I got here · Beyond code · What I care about · Say hello.
- Do **not** hard-code a fixed "books" or "psychology" list. Treat his interests as themes.

**Context pack (safe to use on the public page):**
- Works spec-first: thinks on paper, decomposes big features into small shippable slices, believes clarity is the key. Uses Claude Code and Codex, reviews and tests what AI produces, keeps ownership of the result.
- Goal in his own words: to have skills across the whole software lifecycle, so that even as AI gets very efficient he is never replaced.
- Learned web development through Programming Hero courses (Complete Web Development 2023, Next Level Web Development 2024), then built projects, then jobs. Left school early, worked hard physical jobs, made a promise to himself to build a skill, and found programming. `[REVIEW]` Write this part briefly and with dignity, no drama, no details.
- Daily: exercises, reads, practises English. Speaks English well; works daily in English with US teammates.
- Interests: cricket (played a lot), tinkering with small circuits (lights run from a phone charger), drawing, space and astronomy (since about 2021), reading, psychology, general knowledge, habit building, personal development.
- Teaches his sister English.
- Communication: has talked with 1,000+ people on Clubhouse, HelloTalk and Duolingo `[REVIEW]`.
- Uses deep-focus study sessions.
- Problem solving: 188 problems solved on Codeforces, CodeChef and LeetCode.
- Work context: Front-End Developer at SpaceCats Tech since Mar 2025, US hospitality client.
- Photo: `public/me/me.jpeg` (keep).

**Never put on any public page:** family members or their deaths, debts and loans, income or salary, the house, religion or beliefs, plans for a second job, exact home village, birth date or age, "money oriented" wording, Upwork earning goals, Upwork mentor materials, employer or client internals, credentials, real staff data, anything from the private `who-am-i-database` beyond the context pack above.

## 7. Variants requirement

For **each** of these 6 areas build **3 different layout versions**: Profile (Hero + About + sidebar card), Skills, Experience, Projects, Contact, Learn more about me.
- Same real content in all three; only **layout, positioning, typography, cleanliness and information hierarchy** differ. You decide the best layouts and typography.
- No colour changes. Keep the cyan accent variables and both themes. Transparency and glass look may be used where it improves clarity.
- Keep the **base version** (today's components) untouched and selectable, so Shakil can always go back without reverting code.
- One config picks the active version per area, default `base`:
  `src/config/variants.ts` -> `{ profile: "base" | "v1" | "v2" | "v3", skills: ..., experience: ..., projects: ..., contact: ..., me: ... }`.
- Add a small dev-friendly way to preview every version without editing code, for example a `?profile=v2&skills=v3` query override read in `src/app/page.tsx`, or a floating switcher shown only when `process.env.NODE_ENV !== "production"`.
- Put new versions in `src/modules/<area>/variants/v1|v2|v3/`. Share data from `src/config/content.ts` and the `data/` files only; do not duplicate copy inside variants.
- Each variant must work in dark and light mode, on mobile and desktop, with keyboard focus, `prefers-reduced-motion`, no layout shift, and no console errors.
- Final deliverable `VARIANTS.md`: for each area, one short paragraph per version (idea, what is different, trade-off) so Shakil can pick fast. He may pick a different version per area.

## 8. Code conventions (from the repo and Shakil's standards)

- Next.js App Router, React 18, Tailwind 3, framer-motion, gsap, lenis, lucide-react, sonner.
- Text lives in `src/config/content.ts`; icons and images stay with the data files.
- Direct imports, no barrel files. Delete dead code, unused imports and stray `console.log` in every file you touch. No `&&` with a numeric left side. Prefer early returns over nested ternaries.
- Fix a bug at the component that renders it, not in each caller. Anything that changes behaviour outside this brief goes into your final report as a follow-up, not into the change.
- Use `next/image` where practical; lazy-load heavy previews.

## 9. Remaining items (placeholders, do not invent)

- X URL.
- FixItNow live front-end URL.
- Real hotel-operations screenshots (dummy until Shakil provides them).
- Real hover-preview screenshots for the public sites (capture later; component must tolerate missing files).
- Radyan-it and CloudGen logos (letter badges for now).
- Open for Shakil's review: combined Metro card, project order, the "1,000+ people" line, the Training list, Fahim Abdullah line, the origin-story paragraph on `/me`.

## 10. Tasks (do them one by one, report after each)

1. **Facts pass (shared data).** Update `content.ts`, `socials.ts`, `experiences.ts`, `projects.ts`, `skills.ts`, `ProfileCard`, `ProfileSidebar` stats and footer to match sections 2-5. Remove every "4+", "20+", "SCIC", "Machine Learning (Phitron)", "Anthropic" and Plan Pixel reference. Copy the résumé. Do not add a WhatsApp link. Run typecheck and lint.
2. **Variant infrastructure.** `src/config/variants.ts`, the preview override, and a wrapper per area that renders `base` or `v1/v2/v3`.
3. **Profile** variants (3).
4. **Skills** variants (3), grouped as in 5.2.
5. **Experience** variants (3) including the certificate modal and the problem-solving block.
6. **Projects** variants (3) including the hover scroll preview and the label system.
7. **Contact** variants (3) including the sidebar socials.
8. **Learn more about me** route with 3 variants, plus `ME-PAGE-REVIEW.md`.
9. **Wrap-up.** `VARIANTS.md`, a final typecheck and lint, and a short report: what changed, what was not verified in a browser, and the open placeholders from section 9.
