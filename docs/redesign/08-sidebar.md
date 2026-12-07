# Task 08 — Profile sidebar (`v4`, banner + overlapping avatar)

Starts after tasks 00 and 00b. Read `RULES.md`. Target picture: `reference/sidebar-3.png` (full 1920×1080 frame, the sidebar is the 340px column at x=261; everything else in that picture is only context). Pixel source: `source/sidebar-variants.cjs` → variant `3` and its `CSS` string (`.side`, `.sb`, `.chp`, `.pri`, `.sec`).

## What changes compared to today's sidebar
**Removed:** the `Digital portfolio / 2026` kicker, the `3+` / `188` stats block, the `Current role / My approach` card, and the social icons at the very bottom.
**Added/changed:** a dotted banner behind a centred avatar, the five social icons directly under the name (where the stats were), the nav restyled as a contents list, `Working across` as chips. The two buttons stay at the bottom.

## Owned files
- NEW: `src/modules/shared/components/profile-sidebar/ProfileSidebarV4.tsx` (client component, plus small sub-components in the same folder if you want).
- EDIT: `src/modules/shared/components/ProfileSidebar.tsx` — add at the top of the component: `if (variant === "v4") return <ProfileSidebarV4 isMe={isMe} />;` (keep the old code for the other variants; hooks must not be called conditionally — put the branch in a thin wrapper or move the old body into `ProfileSidebarBase` and keep the exported `ProfileSidebar` as the switch).
- EDIT: `src/app/me/page.tsx` — pass `variant={selection.profile}` to `<ProfileSidebar isMe />` so `/me` uses the same sidebar.
Do not edit `SidebarNav.tsx` / `SidebarSocials.tsx` (reuse their data; copy the observer logic into the V4 component).

## Structure (top to bottom, width 340px, height = viewport, solid `#0d0e11` card, 1px side borders `rgba(255,255,255,.05)`)
1. **Banner** — height 74px, `background: linear-gradient(180deg, rgba(23,201,240,.14), transparent), url("/tile.svg")`, bottom border `1px solid rgba(255,255,255,.07)`.
2. **Avatar** — 104px circle, centred, overlapping the banner by 52px (`margin-top: -52px`). Ring: 3px `conic-gradient(from 200deg, #17c9f0, rgba(23,201,240,.15), #17c9f0)`; inner image `/me/me.jpeg` (`object-fit: cover; object-position: top`) with a 3px `#0d0e11` border.
   - **Visibility rule (owner's preference):** the avatar is shown only once the visitor has scrolled away from the hero (the hero already shows his photo), and always on `/me`. The current `ProfileSidebar.tsx` already implements this (`showPhoto`: hero `#home` bottom ≤ 80px, IntersectionObserver + scroll + resize, `isMe` → true). **Reuse exactly that logic.** Reserve the avatar's space so the layout never jumps; hidden = `opacity: 0; transform: translateY(6px) scale(.96)`, visible = `opacity: 1`, 200ms ease. Respect `prefers-reduced-motion`.
3. **Identity** (centred, margin-top 12px): name `content.site.name` 24px Space Grotesk 600, letter-spacing `-.02em`; role `content.sidebar.role` 13.5px `rgba(244,244,245,.68)` (margin-top 3px); location line `content.hero.location`, 11.5px `rgba(244,244,245,.6)`, `MapPin` 12px in accent, margin-top 9px.
4. **Socials bar** (margin-top 18px): one bordered container (1px `rgba(255,255,255,.1)`, radius 14px, background `rgba(255,255,255,.025)`, `overflow: hidden`), equal cells (one per social with an `href`), 40px high, 1px dividers `rgba(255,255,255,.08)`. Icons 16px, white, from the existing `SidebarSocials` mapping (LinkedIn, Email, Facebook, GitHub; no WhatsApp; skip a social whose `href` is empty). Same link attributes as `SidebarSocials` (new tab, `rel`, `aria-label`).
5. **Contents nav** (margin-top 16px): top border `1px solid rgba(255,255,255,.08)`; 7 rows (Profile, About, Skills, Experience, Projects, Contact, More about me) — same targets, icons and active-section logic as `SidebarNav.tsx` (including `/me` handling and the `sidebar-section-change` event). Row: height 41px, bottom border `1px solid rgba(255,255,255,.07)`, icon 17px, label 14px, gap 12px. Inactive: text `rgba(244,244,245,.7)`, right side mono number `01–07` (9.5px, `rgba(244,244,245,.5)`). Active (`aria-current`): text white/600, icon in accent, right side an accent `→` instead of the number.
6. **Working across** (margin-top 18px): mono 10px uppercase label `content.sidebar.breadthLabel`, then chips from `content.sidebar.breadth`: 11px text, padding `5px 10px`, radius 999px, border `1px solid rgba(255,255,255,.1)`, background `rgba(255,255,255,.04)`, wrap with gap 6px.
7. **Actions** pinned to the bottom (`margin-top: auto`, gap 10px, padding-bottom 22px): `Download Resume` primary (height 44px, radius 14px, accent background `#17c9f0` text `#04181c`, shadow `0 6px 22px -6px rgba(23,201,240,.55)`, `ArrowDownToLine` icon, `download` attribute, `content.hero.secondaryCtaHref`) and `Get in touch` secondary (height 42px, radius 14px, 1px border `rgba(255,255,255,.1)`, background `rgba(255,255,255,.03)`, `Mail` icon + `ArrowUpRight`, href `isMe ? "/#contact" : content.navbar.ctaHref`). **No social icons here.**
Side padding 22px everywhere except the banner (full width). The column must fit 1080px height without scrolling at 1920×1080 (the picture shows about 270px of free space between Working across and the buttons). Below `xl` the sidebar is hidden exactly as today.

## Not included yet
A "Before & After" entry (the owner will describe it later). Leave the free space; do not add anything for it.
