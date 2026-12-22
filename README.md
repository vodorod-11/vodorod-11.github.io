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
npm run dev      # start the Vite dev server
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build locally
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs
dependencies with `npm ci`, runs `npm run build`, and deploys `dist/` to
GitHub Pages via `actions/configure-pages`, `actions/upload-pages-artifact`
and `actions/deploy-pages`.

One-time repo setup: in **Settings → Pages**, set the source to
**GitHub Actions**.

## Project structure

```
index.html                  Vite entry page
public/
  favicon.svg               gold quest-diamond "N" icon
  assets/                   game screenshots
src/
  main.tsx                  React entry
  App.tsx                   page composition only
  data.ts                   thin re-export barrel (imports stay stable)
  data/                     content, one module per domain
    profile.ts              contact links, route stops, stats
    projects.ts             featured projects + quest briefings
    roles.ts                quest-log experience timeline
    skills.ts               skill groups + interests
    background.ts           education, certifications, languages
    index.ts                barrel
  types/
    index.ts                shared content interfaces
  hooks/
    useQuestFlash.ts        route-stop scroll + quest-log flash, deep links
    useReveal.ts            reveal-on-scroll
    useCountUp.ts           animated stat counters
  lib/
    motion.ts               prefers-reduced-motion helper
  styles.css                aggregator (@imports in cascade order)
  styles/                   base, hero, projects, questlog, skills,
                            background, footer, responsive, print
  components/
    Nav.tsx  Hero.tsx  RouteCard.tsx  Stats.tsx
    FeaturedProjects.tsx  QuestLog.tsx  Skills.tsx
    Background.tsx  Footer.tsx  Embers.tsx  icons.tsx
```

Edit content in `src/data/*`, styling in `src/styles/*`, behaviour in
`src/hooks/*` — components only render.
