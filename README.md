## Kernel Creative Media site

Website for Kernel Creative Media, built with [Astro](https://astro.build).

[![Netlify Status](https://api.netlify.com/api/v1/badges/bb077d88-3eb0-4703-b633-8af913f49ffd/deploy-status)](https://app.netlify.com/sites/nervous-euler-fdae1e/deploys)

## Setup

Requires Node 24 (see `.nvmrc`).

1. `npm install`
2. `npm run dev`

## Content

- Site details, navigation, services, portfolio and team: `src/site.ts`
- Page layout and remaining copy: `src/pages/index.astro`
- Images: `src/assets/`
- Icons: `src/components/Icon.astro`, from [Font Awesome 4.3](https://fontawesome.com/v4/) (SIL OFL 1.1)

## Contact form

The form uses [Netlify Forms](https://docs.netlify.com/manage/forms/setup/). Form detection and the email notification are set in the Netlify dashboard. It can't be submitted locally.

## Build

`npm run build` outputs to `dist/`. Netlify deploys automatically on push.

The previous Hugo site is at the `hugo-site` tag.
