# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardimakefun/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardimakefun/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData — angka resmi Indonesia dalam satu tempat: penduduk, ekonomi, harga, pekerjaan, dan kesejahteraan, dari publikasi resmi BPS. Built for the [best-national-statistics-site-20261126-0539](https://make.fun/c/best-national-statistics-site-20261126-0539) bounty on make.fun.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — static files only, no build step, no network requests. The entrypoint `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site: `index.html`, `style.css`, and ES modules `data.js` (every figure, each traced to a BPS release), `charts.js` (hand-rolled SVG charts), `views.js` (nine sections), `main.js` (hash router, CSV export, table search/sort).
- `screenshots/` — four real renders of the running site (desktop overview, desktop economy, desktop regions, phone overview).
- `vendor/makefun-frontend.ts` — the kit's dossier builder, unchanged.

## Data

Every figure is verified against an official release — Badan Pusat Statistik (BPS) unless the page says otherwise — and listed with its source on the site's Sources page. No figure is estimated: anything that could not be verified was left out.

<sub>Built for [make.fun](https://make.fun/?ref=0vh6bwht) — the bounty platform.</sub>
