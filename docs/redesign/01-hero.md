# Task 01 — Hero (Profile area, `v4`)

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/hero-v1.png`. Pixel source: `source/hero-variants.cjs` → variant `v1` (the variant function and the `page()` template).

## Owned files
- NEW: `src/modules/home/variants/v4/ProfileV4.tsx`, `src/modules/home/variants/v4/useBleedRight.ts`
- EDIT: `src/modules/home/ProfileArea.tsx` (add one branch: `if (variant === "v4") return <ProfileV4 />;`)
Do not edit `content.ts`, the sidebar, the navbar, the existing hero files or v1–v3.

## What it is
Content on the left, the owner's photo on the right **bleeding to the right edge of the viewport**. The foam background (task 00) shows behind everything. Section id must stay `id="home"` (the navbar links to it). Section height: `min-height: calc(100vh - 64px)` (64px = navbar height).

## Left column (width 560px, starts 56px below the top of the section, NOT vertically centred)
Top-to-bottom, exact values:
1. **Eyebrow**: text `Shakil Ahmmed / Portfolio`. `.font-ui-mono`, 13px, uppercase, letter-spacing `.2em`, accent colour. (No leading line here.)
2. **H1** (margin-top 14px): Space Grotesk (`font-display`), weight 600, **60px**, letter-spacing `-.035em`, line-height 1. Three lines using `content.hero.title` / `titleAccent`: `AI-Powered` / `Full-Stack` (accent colour, `white-space: nowrap`) / `Developer`. Render the three lines with `<br />` or block spans; the string must still be `AI-Powered Full-Stack Developer` for screen readers.
3. **Description** (margin-top 20px): `content.hero.description`, 17px, line-height 1.65, colour `rgba(244,244,245,.68)`, max-width 520px.
4. **Buttons** (margin-top 26px, gap 12px), pills, padding `14px 26px`, 15px / weight 600:
   - Primary = **Download Resume** → `content.hero.secondaryCtaLabel` / `secondaryCtaHref` (`/resume.pdf`). Accent background, text `#04181c`, shadow `0 8px 30px -8px hsl(var(--accent-primary)/.7)`. Keep the existing download behaviour/attributes.
   - Secondary = **Contact** → `content.hero.primaryCtaLabel` / `primaryCtaHref` (`#contact`). Background `rgba(255,255,255,.06)`, border `1px solid rgba(255,255,255,.1)`.
   (Note the emphasis swap vs. the current site: Download Resume is now the filled button.)
5. **Tool chips** (margin-top 24px, gap 10px, wrap): `Claude Code`, `Codex`, `Figma`, `Git & GitHub`. Pill, 14px, padding `8px 14px`, background `rgba(20,20,22,.88)`, border `1px solid rgba(255,255,255,.1)`. These four names are the "big names" allowed by `PORTFOLIO-CONTEXT.md` section 2. Put them in a small constant in the component file (not in content.ts).
6. **Footer row** (margin-top 30px, padding-top 22px, top border `1px solid rgba(255,255,255,.1)`, flex, gap 44px, `align-items: flex-end`):
   - Stat: `content.hero.yearsValue` (`3+`) over `content.hero.yearsLabel`.
   - Stat: `content.hero.projectsValue` (`188`) over `content.hero.projectsLabel`.
   - Mono line `content.hero.stackValue` (`Plan · Build · Test · Ship`): `.font-ui-mono`, 12px, uppercase, letter-spacing `.14em`, colour `rgba(244,244,245,.62)`, left border `2px` accent, padding-left 12px.
   Stat number: Space Grotesk 600, 38px, letter-spacing `-.03em`, accent colour, line-height 1. Stat label: 13px, `rgba(244,244,245,.62)`, margin-top 6px.

## Right: photo
- File: `public/me/me.jpeg` (560×560; it is the owner's chosen photo "number 2"). Do not use another photo.
- Positioning: absolute inside the hero section, `top: 0; bottom: 0; width: 700px`, and its **right edge = the viewport's right edge**. Implement with the client hook `useBleedRight(ref)`: it measures `window.innerWidth - section.getBoundingClientRect().right` (on mount and on resize via `ResizeObserver`/`resize`) and sets a CSS variable `--bleed-right` on the section. Photo style: `right: calc(-1 * var(--bleed-right, 0px))`. Fallback before hydration (CSS only): `var(--bleed-right, calc(max(0px, (100vw - 1440px) / 2) + 32px))`. Below `xl` (no sidebar) the photo is hidden or placed above the text; keep it simple and never overflow.
- Image: `next/image` with `fill`, `priority`, `sizes="700px"`, `object-fit: cover`, `object-position: 60% 18%`, alt `Shakil Ahmmed`.
- Mask on the image wrapper (both gradients, intersected): `mask-image: linear-gradient(to right, transparent 0, #000 30%), linear-gradient(to bottom, transparent 0, #000 14%)`, `mask-composite: intersect`, and `-webkit-mask-image` / `-webkit-mask-composite: source-in` for Safari/Chrome.
- Role chip on the photo: `position: absolute; right: 28px; bottom: 32px` (relative to the photo box). Content: an accent dot (7px) + text `Front-End Developer at SpaceCats Tech` (build it from `content.sidebar.currentValue` + ` at ` + `content.sidebar.currentCompany`). Chip style as the tool chips.
- Text must stay readable: the left column sits above the faded part of the photo (`z-index`: content above photo).

## Remove from the v4 hero (do not render, but do not delete the files)
The curtain intro, `ParallaxGalleryBackground`, `HeroPortraitStrip`, `ScrollHint`, `SpotlightCursor`, the right-hand stat cards, the location line (the sidebar already shows location). `PORTFOLIO-CONTEXT.md` section 4 says to keep the parallax gallery hero background for the **base** hero: it stays available as `base`; only v4 omits it by the owner's decision.
Ghost watermark titles: the mockup has none in the hero. Do not add any to the v4 hero.

## Acceptance checklist
- [ ] `/?profile=v4` renders `ProfileV4`; `?profile=base|v1|v2|v3` unchanged.
- [ ] Every value above matches (font sizes, spacing, colours, copy from `content.ts`, no invented text).
- [ ] Photo reaches the viewport right edge at ≥1280px with the fade mask, no horizontal scrollbar.
- [ ] Section `id="home"` kept; navbar anchor still works.
- [ ] Only the files in "Owned files" were changed.
- [ ] `npx tsc --noEmit` and `npm run lint` pass.
- [ ] Report: pixel match vs `reference/hero-v1.png` **not verified in a browser** (unless the owner ran it).
