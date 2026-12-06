# Task 04 — Experience (`v4`, "jobs + side column" layout)

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/experience-2.png`. Pixel source: `source/experience-variants.cjs` → variant `2` and its `CSS` string.

## Owned files
- NEW: `src/modules/experience/variants/v4/ExperienceV4.tsx`
- EDIT: `src/modules/experience/ExperienceArea.tsx` (add one `v4` branch)
Do not edit other variants. Keep the existing certificate modal (`CertificateModal.tsx`) and wire the certificate rows to it.

## Content (from `src/modules/experience/data/experiences.ts` and `PORTFOLIO-CONTEXT.md` §5.3–5.5; never invent)
- Header: eyebrow `03 — Professional Journey`, 54px title `Experience <accent>& milestones.</accent>`, one-line description (existing copy).
- Left column (grid `1.55fr 1fr`, gap 16px): three job cards stacked (gap 14px). Card = badge (SpaceCats uses `public/inspiration/gk.png`; Radyan-it `R` and CloudGen `C` use a cyan letter badge), role, company in accent, mono date + location line, dot bullets. The current job has a `current` pill and a soft cyan glow top-right.
- Right column: Problem solving card (mono label, big `188` + `solved`, three tiles with platform logo from `public/inspiration/{codeforces.png,codechef.jpeg,leetcode.png}`, count, name, caption; CodeChef caption `2★ · Problems solved`), then Certificates card (`05`, count `3`, rows with thumbnail from `public/inspiration/{webdev-l1.jpg,next-level.jpg,phitron.png}`, title, `issuer · year`).
- Profile links for the three platforms stay on those tiles (anchors, new tab).

## Style
Shared tokens only (`.foam-card`, `.foam-eyebrow`, `.font-ui-mono`). Card padding 20px 22px, radius 20px. Bullets: 14px, line-height 1.55, 6px cyan dots. Mobile: single column, same order.
