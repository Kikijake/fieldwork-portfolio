# TODO — feat/project-first

Working list for the current round. Tick each item as it lands; decisions live in `AGENTS.md`.

## Already done (earlier rounds)

- [x] Project-first rework: Hero → Projects → About → How I work → Contact, 11 visible projects, flagships with expandable detail, removed toolkit/career/skill percentages.
- [x] Myanmar seasons: Cool, Hot and Rainy day/night scenes, Yangon-time auto atmosphere, remembered manual switcher with Auto reset, reduced-motion and offscreen pause.
- [x] Weather and design approved by user — leave all six scenes exactly as they are.

## This round

- [x] 1. Phone changed to **+95 9776945055** everywhere (`site.ts` display; `tel:+959776945055` kept; verified in the built Contact card at 1440 and 390).
- [x] 2. Hero: **“Full-Stack Software Engineer”** is now a clear, bold uppercase role line with a marigold rule; the intro pill reads **“Ye Htet San · also known as Kikijake”**. Verified in all six scenes at 1440, 1024 and 390.
- [x] 3. About: added “Where I've worked” with one line per company — KME Solutions, K-Win Technologies, Blue Ocean Operating Management, Zote by Focus Innovation, with roles and dates from the latest CV and **Full Stack Developer (Junior)** for the last two. (Data in `site.ts` `workHistory`.)
- [x] 4. Easy Card: swapped the welcome screen for the editor screenshot (`EasyCard1.png` → `public/media/projects/easy-card.webp`, 1600×793) and updated the alt text.
- [x] 5. Share image: replaced `public/og-image.png` with a fresh 1200×630 capture of the current Cool Day hero (headline, role, alias, availability tag, landscape). Updated Open Graph/Twitter description and image alt in `layout.tsx`; added optional `NEXT_PUBLIC_SITE_URL` support for absolute share URLs (documented in README).
- [x] 6. Rewrote `README.md` for the project-first structure, 11 projects, Myanmar seasons/atmosphere store, accessibility, content rules and current architecture.
- [x] 7. Link check (fresh build, 31 Dec 2026):
  - Internal anchors `#top`, `#main`, `#projects`, `#about`, `#approach`, `#contact` all resolve; CV PDF, `og-image.png` and all media return 200 locally.
  - External: ZayOS, Tokenation, Thadar Wint Htal Logistics, Green Paradise Travel Laos, Ye Htet Loves Phoo Phoo, Lian Za Biak Portfolio, Htet Htet Oo Lwin Portfolio, Easy Card demo, all seven GitHub links — **200 OK**.
  - KiKiToDoList Render demo: **200 OK** after a ~28 s cold start (it sleeps when idle; first load may be slow).
  - LinkedIn: returns **999** to curl (LinkedIn blocks non-browser clients); URL unchanged and valid in a browser.
- [x] 8. QA passed: `npm run typecheck`, `npm run lint`, `npm run build`; Playwright at 1440/1024/390 across all six scenes — role line/alias visible, phone correct, four work rows, no console errors, no horizontal overflow.
- [ ] 9. Show the user screenshots; merge to `main` / deploy only after explicit approval.

## Screenshots (this round)

`/tmp/opencode/qa/final/`
- Hero: `hero-{1440,390}-{cool,hot,rainy}-{day,night}.png`
- About work list: `work-{1440,1024,390}-cool-{day,night}.png`
- Easy Card: `easycard-{1440,390}.png`
- Contact/phone: `contact-{1440,1024,390}-cool-{day,night}.png`
- Share image: `public/og-image.png` (preview copy in `/tmp/opencode/qa/og-candidate.png`)

## Intentionally not doing

- [x] **Planet Hub** — excluded by user decision (30 Dec 22:03; 31 Dec 00:56). No card, no image request, no link; project count stays Eleven.
- [x] **Snow removal from Cool** — dropped: user confirmed the weather and design are satisfied as-is.
