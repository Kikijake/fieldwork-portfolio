# Fieldwork Portfolio — Working Agreements

Personal portfolio for **Ye Htet San** ("Fieldwork"), in `Kikijake/fieldwork-portfolio`.
Current work branch: `feat/project-first`. `main` (`06b4a13`) stays untouched until the user approves a merge; `feat/myanmar-seasons` stays unmerged (it is already an ancestor of `feat/project-first`). The legacy `MyCyberPortfolio` repo is reference only — never edit it.

## Goals

- Project-first personal portfolio, not an animated CV.
- Main idea: **"I build for real people."** Full line: "I build for real people, from a gift for someone I love to software that businesses run on."
- Keep the current design, theme, animations, Myanmar seasons and profile photo. **Weather and design are approved as-is — do not change the season scenes without a new request.**
- No skills list, no toolkit, no long job descriptions, no career timeline.
- Availability: open to full-time roles and freelance work.

## Identity & information presentation (agreed)

- Ye Htet San, **also known as Kikijake**. Portrait is the supplied headshot; no cartoon avatar.
- Page order: **Hero → Projects (largest) → About → How I work → Contact.**
- **Projects: 11 total**, grouped as Products (ZayOS, Tokenation), Client work (Thadar Wint Htal Logistics, Green Paradise Travel Laos), Made for someone (Ye Htet Loves Phoo Phoo, Lian Za Biak Portfolio, Htet Htet Oo Lwin Portfolio), Early builds & experiments (Easy Card, KiKiToDoList, Pizza Order System, Kiki's Pet Store).
- Every project is visible — nothing behind "show more". Each card has an image, one plain sentence, a few tech tags and its existing working links. ZayOS and Tokenation are slightly larger flagship cards with detail in expandable panels.
- **Planet Hub is intentionally excluded** (user: 30 Dec 22:03 "remove planet hub"; 31 Dec 00:56 "forget the planet hub… it doesn't need to show"). No card, no image, no link, project count stays **Eleven**.
- ZayOS is team employment work at KME Solutions — state my part; may use the approved visual and `zayos.com.mm`. K-Win contributions stay generic. Work repos are not shown.
- Tokenation is my own live product with real users — website link only, no repo link.
- Green Paradise Travel Laos is freelance.
- Pizza Order System intentionally has no links. Kiki's Pet Store gets GitHub only. KiKiToDoList keeps its Render demo + repo. Easy Card shows the editor screenshot (`EasyCard1.png` from the old portfolio), not the welcome screen.
- Made-for-someone facts: Phoo Phoo = Valentine's gift for my girlfriend, finished on time for 14 February; Lian = friend moving abroad to work in a bakery; Htet Htet Oo Lwin = friend working toward becoming a teacher.
- Removed for good: toolkit list, long career descriptions, skill percentages, "Evidence note"/benchmark disclaimers. Keep the CV as a download.
- Copy: first person, simple and warm. Do not invent stories, results, client reactions, dates, roles, links or assets. If an image is missing, ask the user — never fake one. Broken/sleeping personal projects keep the old portfolio's screenshot and links.
- About: short personal story grounded only in verified facts (Yangon, Kikijake, 2+ years building software, KME Solutions, Tokenation, CS/English study, earlier work at an international school). No invented "how I fell in love with code" story.
- **About work history:** one line per company with role and dates from the latest CV:
  - KME Solutions — Mid-Level Full Stack Software Engineer · Jul 2026 – Present
  - K-Win Technologies — Full Stack Developer & Assistant Team Lead · Aug 2025 – Jun 2026
  - Blue Ocean Operating Management — Full Stack Developer (Junior) · May 2025 – Jun 2025
  - Zote by Focus Innovation — Full Stack Developer (Junior) · Mar 2024 – Apr 2025
  - (Blue Ocean and Zote titles are not printed on the latest CV; user confirmed "Full Stack Developer (Junior)" is correct.)
- **Hero:** make "Full-Stack Software Engineer" clearly visible and add "also known as Kikijake".
- **Contact:** phone display **+95 9776945055** (`tel:+959776945055`), email `yehtetsan295814@gmail.com`, location Yangon, GitHub `Kikijake`, LinkedIn `ye-htet-san-97335b271`, CV `/cv/Ye_Htet_San_CV_2026.pdf`.

## Sources of truth

- Latest CV (facts only, do not copy its wording or order): `public/cv/Ye_Htet_San_CV_2026.pdf`.
- Old portfolio for project images, links and personality: `../MyCyberPortfolio` (no cartoon avatar; its old phone number and its Planet Hub entry are historical only).
- `src/content/site.ts`, `src/content/projects.ts`, and the components in `src/components/`.

## Seasons & accessibility (approved — keep working)

- Atmosphere follows Yangon time (UTC+6:30, no DST): Hot Mar 1–May 15, Rainy May 16–Oct 31, Cool Nov 1–Feb 29; day 06:00–18:00, night 18:00–06:00.
- Auto by default. The switcher remembers a manual choice in `localStorage` (`fieldwork-atmosphere-v1`, `{mode:'manual',season,time}`) and has an **Auto** reset.
- All six scenes readable. Reduced motion disables animation, offscreen scenes pause, mobile uses fewer particles.
- Scene cues already built and approved: Hot — golden fields, padauk, toddy palms, Thingyan child tipping a bucket (no bowl fountain, no palm/ox overlap), bullock cart, Bagan and pagoda; Rainy — grey-blue sky, rain, paddy, puddles, Pathein umbrella, U Bein-style bridge receding along the road, lake behind foreground flora, Inle boat in open water; Cool — mist, soft light, blue Shan hills, Taunggyi balloons, pagoda and cart, plus the approved falling snow and snow dusting (do not remove unless asked).
- Myanmar details stay distant and respectful: no Buddha images, monks or political symbols.
- Night uses the full dusk theme across the whole page.

## Workflow

- Do all work on `feat/project-first` in this repo; commit there only.
- **Show screenshots before merging or deploying.** Never merge to `main` or deploy without explicit user approval. Deployment is deferred.
- Keep `AGENTS.md` and `TODO.md` current; tick tasks in `TODO.md` as they land.
- QA before handing over: `npm run typecheck`, `npm run lint`, `npm run build`; Playwright screenshots at 1440, 1024 and 390 widths, day and night as relevant; no console errors, no horizontal overflow.
- Pushing: plain SSH push hangs on a passphrase prompt. Push over HTTPS for this repo:
  `git -c credential.helper='!f() { echo username=x-access-token; echo "password=$(gh auth token)"; }; f' push https://github.com/Kikijake/fieldwork-portfolio.git feat/project-first`
  then update the local tracking ref.
- Static export to `out/` via `npm run build`; preview with `python3 -m http.server 4173 --directory out`.
- Playwright lives at `/home/kikijake/.npm/_npx/e41f203b7505f1fb/node_modules/playwright` (`chromium.launch({channel:'chrome'})`). QA screenshots go to `/tmp/opencode/qa/`.
