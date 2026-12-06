# Task 06 — Contact + footer (`v4`, "email-first" layout)

Starts after Task 00 is merged. Read `RULES.md`. Target picture: `reference/contact-4.png`. Pixel source: `source/contact-variants.cjs` → variant `4` and its `CSS` string.

## Owned files
- NEW: `src/modules/contact/variants/v4/ContactV4.tsx` (+ footer component in the same folder); EDIT `src/modules/contact/ContactArea.tsx` (one `v4` branch).
- Keep the existing form logic, validation, submit handler and toast (only restyle). Links come from `src/modules/shared/data/socials.ts` (`CONTACT_EMAIL`, `socialLinks`); a social with an empty `href` (X) is not rendered.

## Layout
- Header: eyebrow `05 — Contact`, 54px title `Say <accent>hello</accent>`, description `I can help with full-stack web apps, production front ends and AI-assisted delivery.`
- Email card (full width, glow top-right): mono label `Email me`, the address at 32px Space Grotesk/600, primary pill `Write an email ↗` (mailto).
- Below, grid `1.4fr 1fr`, gap 14px: form card (Name + Email in two columns, Message textarea 120px, `Send message ↗` primary pill bottom-right; placeholders `Your name`, `you@domain.com`, `Tell me about your project, timeline, and goals…`) and an `Elsewhere` card with link rows (icon box 42px, label, `↗`): WhatsApp, LinkedIn, Facebook, GitHub.
- Icons: `icons/social/{whatsapp,facebook,github}.svg` (white), LinkedIn uses existing `public/social-icons/linkedIn.png` (simple-icons dropped LinkedIn), email is a 1.8px-stroke envelope. Copy to `public/social-icons/` (never overwrite).
- Footer (one-row card): brand `S Shakil Ahmmed`, quick links About · Skills · Experience · Projects · Contact · More about me, five icon buttons (36px) for WhatsApp, LinkedIn, Email, Facebook, GitHub; divider; bottom line `© 2026 Shakil Ahmmed. All rights reserved.` left and `Built with intent · Next.js` right (mono, uppercase). Keep the existing resume download reachable (sidebar button stays).

## Mobile
Single column; footer links wrap.

## Footer wiring (this task owns these too)
The footer is a separate component rendered in `src/app/page.tsx` (`<FooterLayout />`, files in `src/modules/footer/`). Do this:
- NEW: `src/modules/footer/FooterSection/FooterV4.tsx` (the one-row footer card described above; reuse the link data of `FooterQuickLinks` / `FooterConnect` and the copy in `content.footer`).
- EDIT: `src/modules/footer/FooterLayout.tsx` — accept an optional `variant?: VariantName` prop; when it is `"v4"` render `FooterV4`, otherwise the current footer.
- EDIT: `src/app/page.tsx` — one line: `<FooterLayout variant={selection.contact} />`. Touch nothing else in that file.
- The `/me` page keeps whatever footer it has today unless it already renders `FooterLayout`; do not add new footers.
