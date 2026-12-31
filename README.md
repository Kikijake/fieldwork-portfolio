# Fieldwork — Ye Htet San

A project-first personal portfolio for **Ye Htet San** (also known as **Kikijake**), a Full-Stack Software Engineer in Yangon, Myanmar.

The site pairs eleven real projects with _Fieldwork_: an original, flat-illustrated Myanmar countryside that changes with the season and the time of day in Yangon. It is a personal-brand site, not an animated CV — no toolkit list, no long career timeline, no skill percentages.

## Page

1. **Hero** — “Ye Htet San · also known as Kikijake”, the role “Full-Stack Software Engineer”, the headline “I build for real people.”, and a link straight to the projects.
2. **Projects** (the largest section) — two flagship cards and nine smaller cards, all visible, nothing hidden behind “show more”:
   - **Products:** ZayOS (team product at KME Solutions, with an expandable “more about what I built” panel), Tokenation (my own live product, with expandable detail).
   - **Client work:** Thadar Wint Htal Logistics, Green Paradise Travel Laos (freelance).
   - **Made for someone:** Ye Htet Loves Phoo Phoo, Lian Za Biak Portfolio, Htet Htet Oo Lwin Portfolio.
   - **Early builds & experiments:** Easy Card, KiKiToDoList, Pizza Order System, Kiki's Pet Store.
   - Every card has a screenshot, one plain sentence, a few tech tags and its working links. Planet Hub is intentionally excluded, and the project count stays eleven.
3. **About** — portrait, short first-person story, quick facts, and “Where I've worked”: one line per company with role and dates from the latest CV.
4. **How I work** — three short working principles plus an “AI-assisted, human-accountable” note.
5. **Contact** — email with copy button, phone, location, LinkedIn, GitHub, downloadable CV, and the footer. The contact scene follows the same season and time as the rest of the page.

## The illustrated countryside

Every scene is hand-authored inline SVG (`FieldScene.tsx`) in one flat, editorial palette, with CSS particles and GSAP/CSS motion. The hero and contact sections both render the active scene.

### Seasons and time of day

The atmosphere defaults to **Yangon time (UTC+6:30, no DST)**:

| Season | Months | Scene cues |
| --- | --- | --- |
| **Cool** | Nov 1 – Feb 29 | Morning mist, soft light, blue Shan hills, Taunggyi festival balloons, golden pagoda, bullock cart, falling snow and light snow dusting |
| **Hot** | Mar 1 – May 15 | Warm golden light, padauk, toddy palms, Bagan and golden stupa, bullock cart, Thingyan water play |
| **Rainy** | May 16 – Oct 31 | Grey-blue sky, rain, deep green paddy, puddles, Pathein umbrella, U Bein-style footbridge receding along the road, lake with Inle leg-rowing fisherman |

**Day** is 06:00–17:59 and **night** is 18:00–05:59, giving six scenes in total. At night the whole page shifts to a dusk theme (deep forest/indigo surfaces, cream text, dark cards) and the scene shows moon, stars, warm lamp light, lantern balloons or fireflies where they fit the season. Myanmar details stay distant and respectful — no Buddha images, monks or political symbols.

### Switcher and persistence

- The compact header control (inside the mobile menu on small screens) lets visitors pick a season and day/night instantly, or press **Auto** to return to Yangon time.
- A manual choice is saved in `localStorage` under `fieldwork-atmosphere-v1` as `{ "mode": "manual", "season": "cool|hot|rainy", "time": "day|night" }`.
- A tiny pre-paint script in `<head>` applies the saved choice before hydration so the page does not flash the wrong scene.
- The atmosphere state lives in `src/lib/atmosphere.ts` and is exposed to components through `AtmosphereProvider` (`useAtmosphere`).
- Reduced-motion visitors get static scenes and no particle animation. Scenes off screen pause their animations via `IntersectionObserver` and the `data-in-view` attribute; mobile renders fewer particles.

## Stack

- **Next.js 16** (App Router, static export) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS 4** for the reset/token layer, with hand-authored component and section styles in `src/app/globals.css`
- **GSAP 3** + **ScrollTrigger** + `@gsap/react` for scene motion, parallax, reveals and scroll-linked atmosphere
- **Canvas 2D** for drifting leaves (`LeafDrift`)
- Self-hosted fonts via `next/font`: Fraunces (display) and Instrument Sans (body)

No backend, database, CMS, analytics or third-party form services. Everything renders from typed content modules at build time.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production export and preview:

```bash
npm run build      # static site emitted to ./out
npm run start      # serves ./out locally (npx serve out)
```

Quality checks:

```bash
npm run typecheck
npm run lint
```

## Structure

```text
src/
  app/
    layout.tsx             metadata, Open Graph/Twitter card, fonts, Header, prepaint script
    page.tsx               Hero → Projects → About → How I work → Contact
    globals.css            design tokens, section styles, atmosphere themes, responsive + reduced-motion rules
    icon.svg
  components/
    Hero.tsx               name/alias, role line, “I build for real people.”, availability tag
    Projects.tsx           ZayOS + Tokenation flagships with <details>, nine-card project grid
    About.tsx              first-person story, facts grid, where-I've-worked lines, portrait
    HowIWork.tsx           three principles + AI-assisted callout
    Contact.tsx            contact card and footer inside the active scene
    Header.tsx             fixed header, desktop nav, mobile menu, atmosphere switcher
    AtmosphereProvider.tsx atmosphere store (useSyncExternalStore) and Yangon clock updates
    AtmosphereSwitcher.tsx season/time picker (header popover + inline mobile panel)
    CopyEmail.tsx          clipboard control with feedback
    MotionOrchestrator.tsx shared scroll-reveal choreography
    illustration/
      FieldScene.tsx       complete illustrated landscape for all six season/time scenes
      HeroScene.tsx        hero scene rig: parallax, sway, pointer response
      ContactScene.tsx     contact scene rig
      LeafDrift.tsx        Canvas 2D drifting leaves
      PaperTear.tsx        torn-paper section edge
    ui/Icons.tsx
  content/
    site.ts                identity, contact, navigation, availability, work history
    projects.ts            project cards, links, flagship details
  lib/
    atmosphere.ts          Yangon season/time logic, persistence, prepaint script
    gsap.ts                GSAP registration and shared exports
public/
  cv/                      Ye_Htet_San_CV_2026.pdf
  media/                   WebP screenshots and portrait (media/projects/ for the nine cards)
  textures/                grain and paper-wash overlays
  og-image.png             1200×630 social share card (current hero, Cool Day)
```

## Content rules

- **Sources of truth:** `public/cv/Ye_Htet_San_CV_2026.pdf` for facts (roles, dates, phone, contact), and the legacy `MyCyberPortfolio` repo for project screenshots, links and personality. Do not copy the CV's wording or order.
- **First person, plain and warm.** Do not invent stories, results, client reactions, dates, roles, links or images. If an image is missing, ask rather than faking one.
- **Projects stay visible.** No project is hidden behind “show more”. ZayOS and Tokenation are the only larger cards; all detail sits in accessible expandable panels.
- **Planet Hub stays out.** The user removed it; the count is eleven.
- **Employment vs. personal:** ZayOS is team product work at KME Solutions (client engagement: Blue Ocean Operating Management). Tokenation is an independent, live product with real users; no user counts or repo links are claimed. Thadar Wint Htal Logistics and Green Paradise Travel Laos are freelance projects. Work repos are not shown.
- **Contacts:** phone display `+95 9776945055` (`tel:+959776945055`), email `yehtetsan295814@gmail.com`, GitHub `Kikijake`.
- **Work history (About):** KME Solutions — Mid-Level Full Stack Software Engineer · Jul 2026 – Present; K-Win Technologies — Full Stack Developer & Assistant Team Lead · Aug 2025 – Jun 2026; Blue Ocean Operating Management — Full Stack Developer (Junior) · May 2025 – Jun 2025; Zote by Focus Innovation — Full Stack Developer (Junior) · Mar 2024 – Apr 2025.

## Motion and accessibility

- All illustration is original inline SVG; raster assets are only grain/paper overlays, project screenshots and the portrait.
- Landscape motion: cloud drift, foliage/grass sway, falling petals or rain or snow, puddle ripples, mist, balloons, birds, fireflies, falling leaves and pointer-responsive parallax.
- `prefers-reduced-motion` disables GSAP/CSS/procedural motion, reveals content immediately, stops the leaf canvas and pauses scene particles.
- Off-screen hero/contact scenes and the leaf canvas pause; mobile uses fewer particles.
- Skip link, focus-visible states, keyboard-operable atmosphere switcher with `aria-expanded`/`aria-pressed`, focus-trapped mobile menu with Escape-to-close, and safe external link attributes.
- Text is checked for contrast in all six scenes at desktop, tablet and mobile widths.

## Deployment

Static export (`output: "export"`, `images.unoptimized: true`) is configured in `next.config.ts`, so the site can be served from any static host. Run `npm run build` and publish `out/`. Deployment and merging to `main` are left to the maintainer.

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) at build time so the Open Graph and Twitter share image URLs resolve absolutely. Without it, Next.js falls back to a localhost URL in the exported HTML.

`AGENTS.md` holds the working agreements and content decisions. `TODO.md` tracks the current round of work.
