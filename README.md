# Hardware Counter

hardwarecounter.com: earnings reviews, trade roundups, technology and weekly quizzes for independent supply store owners. Published by Rundoo, disclosed on every page.

## Publish an article

1. `node scripts/new.mjs <earnings|trade|technology|game> <slug> "Title"` creates `src/content/articles/<slug>.md` with `draft: true`.
2. Fill the front matter (schema: `src/content.config.ts`, validated at build) and write the body.
3. Every number and quote needs a source in front matter. No em dashes.
4. Set `draft: false`, `npm run build`, commit, push to `main`. GitHub Actions deploys to Pages.

## Types

| type | section | extra fields |
|---|---|---|
| earnings | /earnings/ | company, ticker, quarter, sources |
| trade | /trade/ | links (title, url, publication, published, segment, take) |
| technology | /technology/ | sources |
| game | /games/ | questions (q, options, answer index, explain, source) |

New type: add it to the union in `src/content.config.ts`, to `SECTIONS` in `src/lib.ts`, and render its fields in `src/pages/articles/[...slug].astro`.

## Hosting

GitHub Pages (custom domain via `public/CNAME`). DNS is on Vercel (team nick-6864s-projects): apex A records to GitHub Pages, `www` CNAME to rundoo.github.io.
