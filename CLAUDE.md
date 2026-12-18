# Hardware Counter, Lumber Retailer, Garden Retail News (CLAUDE.md)

Three trade sites from one Astro codebase, made by Rundoo.

| site | domain | hosting | sections |
|---|---|---|---|
| hardwarecounter | hardwarecounter.com | GitHub Pages, deploys on push to `main` | earnings, trade, technology, game |
| lumberretailer | lumberretailer.com | Vercel `lumberretailer` | news, market (FRED charts), trade (LBM Desk), technology, game |
| gardenretailnews | gardenretailnews.com | Vercel `gardenretailnews` | trends, news (Big Box Watch), trade (Greenhouse), technology, game |

`SITE=<id>` picks the site at build: config in `src/sites.ts`, articles in `content/<id>/`, theme and favicon in `public/themes/<id>.*`, home page in `src/homes/`, masthead in `src/layouts/Base.astro`. Each site should look different.

## Publish an article

1. `node scripts/new.mjs <site> <type> <slug> "Title"` creates `content/<site>/<slug>.md` with `draft: true`. A type only shows on sites whose `sections` list it.
2. Fill the front matter (schema: `src/content.config.ts`) and write the body. Every number and quote needs a source. No em dashes.
3. Set `draft: false` and run `node scripts/check.mjs [site]`: builds each site and fails on em dashes, unsourced articles, broken internal links, a missing sitemap, or any layout problem at iPhone, small Android and desktop widths (sideways scroll, overflow, overlapping text, text under 12px, chart labels under 10px, tap targets under 24px). Screenshots land in `.check/shots/`. CI runs the same check on every push (`.github/workflows/check.yml`, under 5 minutes). Commit, push to `main`.
4. Lumber Retailer and Garden Retail News: `scripts/deploy.sh [site]` (Vercel CLI from the Mini; Vercel's GitHub app can't see the rundoo org).
5. `node scripts/indexnow.mjs [site]` tells Bing (and so ChatGPT search) about every page in the live sitemap.

Lumber Retailer's market charts read FRED (WPU081, WPU0811, HOUST, PERMIT) at build, falling back to `data/fred/*.csv`.

## DNS

All three domains are on Vercel, team nick-6864s-projects. hardwarecounter.com: apex A records to GitHub Pages, `www` CNAME to rundoo.github.io.
