# Task 10 — Logo (navbar left, footer, favicon; NOT in the sidebar)

> **Owner decision 2026-12-07 (final):** the logo is used in the navbar (icon only, 26px, at the far left of the bar, left of "Home", links to home, no name beside it), in the footer (next to "Shakil Ahmmed") and as the favicon. The sidebar has no logo. The navbar: logo, then the menus on the left, Contact on the right, in a floating rounded frosted bar (variation 06: `h-[46px] rounded-2xl border border-white/[0.12] bg-white/[0.06] backdrop-blur-[20px]`, 8px gap above). The sidebar has no logo. Ignore any earlier rule below that says otherwise.

> **Already implemented by the owner session on 2026-12-07** (uncommitted on `redesign/all`): `Logo.tsx` rewritten, navbar name removed, logo in the sidebar banner (top-left, 30px), `src/app/icon.svg`, `favicon.ico` and `apple-icon.png` replaced, `DynamicFavicon.tsx` deleted and removed from `layout.tsx`. Do NOT redo it: verify against the acceptance list, fix only what is missing, commit.

Runs last. Read `RULES.md`. The logo is a thin ring with a monoline **S** inside, and a cyan orbit dot at one o'clock with a short comet tail along the ring (locked by the owner: variation 12). **There is never a name or any text next to it**: not in the navbar, not in the sidebar, not anywhere. **Dark theme only: no light version, and the mark has no background** (transparent). The only background is the favicon tile. Reference: `logo/logo-sheet.png`. All files are in `docs/redesign/logo/` (pure paths and circles, no fonts).

| File | Use |
|---|---|
| `logo/logo-mark.svg` | full mark, transparent, for large sizes (>= 40px) |
| `logo/logo-mark-small.svg` | transparent, navbar and anything under ~40px (heavier strokes, shorter tail) |
| `logo/icon.svg` | favicon: own dark rounded tile (needed so it reads on light browser tabs too) |
| `logo/favicon.ico`, `favicon-16/32/48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | favicon set |
| `logo/logo-mark-1024.png` | transparent PNG for slides and social (dark backgrounds) |

## Owned files
- EDIT: `src/modules/shared/components/Logo.tsx` (replace the old cursive S with the new mark), `src/modules/shared/components/DynamicFavicon.tsx` (see below), `src/app/icon.svg`, `src/app/favicon.ico` (new or replace), `src/app/apple-icon.png` (copy of `apple-touch-icon.png`, new), `src/modules/footer/FooterSection/FooterBrand.tsx` only if the logo is shown next to text there (see rule 4).
- Do not edit `content.ts`. Do not create other files outside `public/` or `src/app/`.

## Rules
1. `Logo.tsx` keeps its props (`size`, `className`, `glow`) so existing callers keep working. It renders the mark inline as SVG. Use `logo-mark-small.svg` geometry when `size < 40`, otherwise `logo-mark.svg` (copy the paths exactly; the comet tail is many short arcs, keep them). Colours: ring and S use `#f4f4f5`; the dot and the comet tail use the live accent (`hsl(var(--accent-primary))`) instead of the hard-coded `#17c9f0`, so a theme change still recolours them. No background rect. Remove the old halo/gradient/filter code and the unused `glow` behaviour (keep the prop accepted but ignored, or remove it and fix callers).
2. **Navbar** (`NavbarContent.tsx` uses `<Logo size={26} glow={false} />`): leave the call, but make sure no text label or name appears beside the logo. If one exists today, report it, do not delete content.
3. **Left sidebar**: the logo sits in the dotted banner at the top-left (30px, `<Logo size={30} />`, vertically centred, 22px from the left edge). It must not touch the overlapping avatar. The avatar and the name heading under it stay.
4. **Footer**: `FooterBrand.tsx` shows the logo at 32px. Keep it, but if it prints the name beside it, leave the name as is (owner said only "no title next to the icon" for navbar and sidebar). Report what is there.
5. **Favicon**: `src/app/icon.svg` = `logo/icon.svg` (exact copy). `DynamicFavicon.tsx` currently rebuilds a favicon from an old S path at runtime and would override the new one: change it to rebuild `logo/icon.svg` with only the dot colour taken from `--accent-primary`, or remove the component and its usage if that is simpler (report which). The `<link rel="icon">` the browser ends up with must show the new mark.
6. Do not add the logo anywhere else.

## Acceptance
- [ ] `/` and `/me`: navbar shows the new ring-S mark at 26px with nothing next to it; no old cursive S anywhere (`grep -rn "M 46 18" src` is empty).
- [ ] Browser tab (check `document.querySelector('link[rel~=icon]')` after load, and request `/icon.svg` and `/favicon.ico` → 200) shows the new mark.
- [ ] Playwright screenshot of the navbar logo (clip 60×60) saved as `verify/logo-final.png`, compared by eye with `logo/logo-sheet.png`.
- [ ] `npx tsc --noEmit` and `npm run lint` pass. Commit `redesign(logo): ring S mark, navbar and favicon`.
