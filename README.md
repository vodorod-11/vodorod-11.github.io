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
- Plain CSS (`src/styles.css`) — no CSS framework
- Content lives as typed data in `src/data.ts`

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
  App.tsx                   page composition + shared interactions
  data.ts                   all site content as typed data
  styles.css                Cinematic Quest theme, print + reduced-motion
  components/
    Nav.tsx  Hero.tsx  RouteCard.tsx  Stats.tsx
    FeaturedProjects.tsx  QuestLog.tsx  Skills.tsx
    Background.tsx  Footer.tsx  Embers.tsx  icons.tsx
```
