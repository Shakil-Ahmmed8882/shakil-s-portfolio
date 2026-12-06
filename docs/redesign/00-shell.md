# Task 00 — Shell: `v4` variant, foam background, shared tokens

**Run this FIRST and alone (about 10 minutes). Tasks 01, 02, 03 start only after this is merged.**
Read `RULES.md` first. Reference: any of `reference/*.png` (all show the background).

## Owned files (only this task may edit them)
`src/config/variants.ts`, `src/modules/shared/components/VariantSwitcher.tsx`, `VARIANTS.md`, `src/app/layout.tsx`, `src/app/globals.css`, `public/tile.svg` (new).

## 1. Add the `v4` variant name
- `src/config/variants.ts`: `VariantName = "base" | "v1" | "v2" | "v3" | "v4"`. `resolveVariants` must accept `"v4"` from the query string.
- Set the defaults: `profile: "v4"`, `about: "v4"`, `skills: "v4"`. Leave `experience`, `projects`, `contact`, `me` exactly as they are.
- `VariantSwitcher.tsx`: add `<option value="v4">Locked design</option>` to the select (keep the others).
- `VARIANTS.md`: add a short "v4 — Locked design" entry under Profile, About and Skills ("approved layout, see `docs/redesign` / owner's spec"). Update the "current default" sentence.
- Until tasks 01–03 land, the `*Area.tsx` files treat unknown names as `base`, so nothing breaks. Do not edit the `*Area.tsx` files (other tasks own them).

## 2. Foam background (the whole page)
- Create `public/tile.svg` with exactly this content (also available as `SPEC/assets/tile.svg`):
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" width="5" height="5" shape-rendering="crispEdges"><rect width="5" height="5" fill="#0A0A0A"/><rect x="2" y="1" width="1" height="3" fill="#1C1C1C"/><rect x="1" y="2" width="3" height="1" fill="#1C1C1C"/></svg>
  ```
  It is the owner's `foam-base-bg.svg` (1920×1080 pattern) reduced to its 5×5 repeating tile.
- In `globals.css`, **dark mode only** (keep light mode as it is): `html, body { background: #0A0A0A url("/tile.svg") 0 0 repeat; }` (no `background-size`, no scaling).
- Owner's rules: **native size, never zoomed in or out; across the whole page, left to right, top to bottom; NOT confined to the 1440px max-width container.** Anything that sits between the body and the visible sections must be transparent: check `src/app/layout.tsx`, `<main>`, `src/modules/shared/background/*` (`AmbientScene`, `BackgroundScene`, `SpatialGrid`) and any wrapper with a solid `bg-*`. Make wrappers transparent. If `AmbientScene`/grid overlays visibly cover or tint the tile, do **not** delete them: keep them but report it under Open questions with the file name.
- The sidebar panel keeps its own solid background. Existing sections (v1–v3, base, Experience, Projects, Contact) simply sit on the new background; do not restyle them.
- Add `overflow-x: clip` to `<main>` (or the top wrapper) so the full-bleed hero photo (task 01) cannot cause horizontal scroll.

## 3. Space Mono + shared classes
- `src/app/layout.tsx`: add `Space_Mono` from `next/font/google` (`weight: "400"`, `subsets: ["latin"]`, `variable: "--font-space-mono"`, `display: "swap"`) next to Inter and Space Grotesk and add its variable to the `<html>` className exactly like the others.
- In `globals.css` (inside `@layer components` if the file uses layers) add the classes defined in `RULES.md` → "Shared design tokens": `.foam-card`, `.foam-card--dashed`, `.foam-eyebrow`, `.font-ui-mono`. Use the exact values from `RULES.md`.

## Acceptance checklist
- [ ] `/?profile=v4`, `?about=v4`, `?skills=v4` are valid (type-check passes), defaults are v4 for those three only.
- [ ] `public/tile.svg` exists, identical to the snippet.
- [ ] `html, body` use the tile at native size, no `background-size`.
- [ ] No wrapper hides the tile; any remaining overlay is listed in Open questions.
- [ ] Space Mono loaded; the four shared classes exist.
- [ ] Sidebar, navbar, theme variables untouched.
- [ ] `npx tsc --noEmit` and `npm run lint` pass.

---

# Task 00b — Shell part 2 (run right after 00, still alone)

Task 00 may already exist as **uncommitted changes on branch `redesign/shell`** in the working tree (`git status` shows `variants.ts`, `VariantSwitcher.tsx`, `VARIANTS.md`, `layout.tsx`, `globals.css`, `public/tile.svg`). Do **not** redo it: compare it with the acceptance checklist above, fix only what is missing, and commit it.

Then 00b, in `src/config/variants.ts` and `VARIANTS.md` only:
- Defaults become `v4` for **all** areas: `experience`, `projects`, `contact`, `me` as well (`profile`, `about`, `skills` already are). Because the sidebar follows `selection.profile`, the new sidebar (task 08) is selected by `profile: "v4"`.
- `VARIANTS.md`: add the same "v4 — Locked design" line for Experience, Projects, Contact and More about me.
- Nothing else. After this, no later task edits `variants.ts`.
