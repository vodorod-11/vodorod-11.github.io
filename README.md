# Nenko Ivanov — Portfolio

Personal portfolio website for **Nenko Ivanov**, Senior Platform Engineer at
Gameloft Sofia. Dark-and-gold "Cinematic Quest" design: career route card,
featured projects with expandable quest briefings and game screenshots, a
quest-log experience timeline, filterable skills, and education /
certifications / languages.

Live at **https://vodorod-11.github.io/**

## Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for dev server and builds
- Plain CSS split by section under `src/styles/` — no CSS framework
- Content lives as typed data under `src/data/`, shapes in `src/types/`

## Local development

```sh
npm install
npm run dev        # start the Vite dev server
npm run lint       # ESLint (TypeScript + React hooks rules)
npm run typecheck  # type-check only
npm run build      # type-check, build into dist/, then prerender the page
npm run preview    # preview the production build locally
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs
dependencies with `npm ci`, runs `npm run build`, and deploys `dist/` to
GitHub Pages via `actions/configure-pages`, `actions/upload-pages-artifact`
and `actions/deploy-pages`.

One-time repo setup: in **Settings → Pages**, set the source to
**GitHub Actions**.

Pull requests are linted, type-checked and built by
`.github/workflows/ci.yml`, so a change that does not compile is caught
before it reaches `main`.

## Prerendering

`npm run build` renders the whole page to HTML at build time
(`src/entry-server.tsx` + `scripts/prerender.mjs`) and writes it into
`dist/index.html`; the browser then hydrates it. Crawlers and visitors
without JavaScript get the full content. Anything that differs between the
build and the browser (count-up, reduced motion, the current year, deep
links) starts from the prerendered state and switches after hydration —
see `src/hooks/useHydrated.ts`.

## Project structure

```
index.html                  Vite entry page (prerendered into at build)
eslint.config.js            lint rules
scripts/
  prerender.mjs             injects the server-rendered app into dist/
public/
  favicon.svg               gold quest-diamond "N" icon
  apple-touch-icon.png      180×180 PNG of the same icon (iOS ignores SVG)
  404.html                  static not-found page served by GitHub Pages
  robots.txt  sitemap.xml   crawler hints
  assets/                   game screenshots (WebP)
src/
  main.tsx                  React entry (hydrates the prerendered page)
  entry-server.tsx          build-time render used by the prerender
  App.tsx                   page composition only
  data/                     content, one module per domain
    profile.ts              contact links, route stops, stats
    projects.ts             featured projects + quest briefings
    roles.ts                quest-log experience timeline
    skills.ts               skill groups + interests
    sideProjects.ts         personal open-source projects
    background.ts           education, certifications, languages
    index.ts                barrel — components import from '../data'
  types/
    index.ts                shared content interfaces
  hooks/
    useQuestFlash.ts        route-stop scroll + quest-log flash, deep links
    useReveal.ts            reveal-on-scroll
    useCountUp.ts           animated stat counters
    useHydrated.ts          false in prerendered HTML, true in the browser
  lib/
    motion.ts               prefers-reduced-motion helper
  styles.css                aggregator (@imports in cascade order)
  styles/                   base, hero, projects, questlog, skills,
                            background, footer, responsive, wide
                            (sticky profile rail from 1400px), print
  components/
    Nav.tsx  Hero.tsx  RouteCard.tsx  Stats.tsx
    FeaturedProjects.tsx  QuestLog.tsx  Skills.tsx
    SideQuests.tsx  Background.tsx  Contact.tsx  Footer.tsx
    Embers.tsx  icons.tsx
```

Edit content in `src/data/*`, styling in `src/styles/*`, behaviour in
`src/hooks/*` — components only render.
