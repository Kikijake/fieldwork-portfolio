# Fieldwork — Ye Htet San

A long-form personal-brand portfolio for **Ye Htet San**, full-stack software engineer in Yangon. Built around _Fieldwork_: an original, hand-illustrated countryside rendered as layered paper-cut/gouache SVG, animated with GSAP and a Canvas 2D leaf system.

The site is part portfolio (selected work, field notes, process, toolkit, career) and part interactive countryside — a "day in the field" that moves from bright morning sky to golden hour as you scroll.

## Stack

- **Next.js 16** (App Router, static export) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS 4** for tokens/reset, with hand-authored section styles in `src/app/globals.css`
- **GSAP 3** + **ScrollTrigger** + `@gsap/react` for scene motion, parallax and scroll-linked daylight
- **Canvas 2D** for drifting leaves (`LeafDrift`)
- Self-hosted fonts via `next/font`: Fraunces (display) and Instrument Sans (body)

No backend, database, CMS, analytics, or third-party form services. Everything renders from typed content modules at build time.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production export and preview:

```bash
npm run build      # static site emitted to ./out
npm run start      # serves ./out locally
```

Quality checks:

```bash
npm run typecheck
npm run lint
```

## Structure

```
src/
  app/
    layout.tsx        metadata, fonts, Header
    page.tsx          homepage composition
    globals.css       design system, section styles, responsive + reduced-motion rules
    icon.svg
  components/
    Header.tsx        fixed header + accessible mobile menu
    Hero.tsx          arrival scene + headline
    About.tsx         field notes + portrait + quick facts
    SelectedWork.tsx  ZayOS, Tokenation, TDWH, Green Paradise
    ZayosExplorer.tsx annotated workspace screenshot with hotspots and tabs
    HowIWork.tsx      four-step working approach
    ProcessDaylight.tsx  sticky scroll-linked sun arc
    Toolkit.tsx       grouped tools and practices
    Career.tsx        experience timeline + education
    Contact.tsx       golden-hour stage, email copy, links, footer
    CopyEmail.tsx     clipboard control with feedback
    MotionOrchestrator.tsx  shared reveal choreography
    illustration/
      FieldScene.tsx  layered SVG landscape (day / golden variants)
      HeroScene.tsx   GSAP scene rig: parallax, sway, pointer response
      ContactScene.tsx  golden-hour scene rig
      LeafDrift.tsx   Canvas 2D drifting leaves
      PaperTear.tsx   torn-paper section transitions
    ui/Icons.tsx
  content/
    site.ts           identity, contact, navigation, availability
    projects.ts       work entries, ZayOS hotspots, external links
    experience.ts     roles and education
    approach.ts       four working principles
    toolkit.ts        tool groups
  lib/gsap.ts         GSAP registration and shared exports
public/
  media/              processed WebP screenshots and portrait
  textures/           grain and paper-wash overlays
  cv/                 downloadable CV (PDF)
  og-image.png        social share image
```

## Content rules

All dates, titles, responsibilities and technologies come from Ye Htet San's CV and verified notes. Nothing is invented.

- **ZayOS** is employment work at KME Solutions (product team; client engagement: Blue Ocean Operating Management) — not personal work. Public link: [zayos.com.mm](https://zayos.com.mm/).
- **Tokenation** is an independent, live product with real users. No user counts or GitHub link are claimed.
- **Thadar Wint Htal Logistics** and **Green Paradise Travel Laos** are freelance projects.
- Availability: open to full-time roles and freelance work.

## Motion and accessibility

- All illustration is original layered SVG; raster textures are only grain/paper overlays.
- Landscape motion: branch/foliage sway, grass and flower movement, falling leaves, drifting clouds, multi-layer parallax, scroll-linked daylight, subtle pointer follow.
- `prefers-reduced-motion` disables GSAP/procedural motion, reveals content immediately, stops the leaf canvas and disables smooth scrolling.
- Mobile uses a dedicated scene composition; hotspots collapse to accessible pins with screen-reader text.
- Skip link, focus-visible states, keyboard-operable tabs/hotspots, focus-trapped mobile menu with Escape-to-close, and safe external link attributes.

## Deployment

Static export (`output: "export"`) is configured in `next.config.ts`. Deploy the generated `out/` directory to any static host. Deployment is intentionally left to the maintainer.
