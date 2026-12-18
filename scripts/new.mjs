#!/usr/bin/env node
// Scaffold an article: node scripts/new.mjs <site> <type> <slug> ["Title"]
import { writeFileSync, existsSync } from "node:fs";
const [site, type, slug, title = "Untitled"] = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);
const sourced = `sources:\n  - title: ""\n    url: ""`;
const extra = {
  earnings: `company: ""\nticker: ""\nquarter: ""\n${sourced}`,
  trade: `links:\n  - title: ""\n    url: ""\n    publication: ""\n    published: ${today}\n    segment: all\n    take: ""`,
  technology: sourced, news: sourced, market: sourced, trends: sourced,
  game: `questions:\n  - q: ""\n    options: ["", "", "", ""]\n    answer: 0\n    explain: ""\n    source: ""`,
}[type];
if (!existsSync(`content/${site}`) || !extra || !slug) {
  console.error("usage: node scripts/new.mjs <hardwarecounter|lumberretailer|gardenretailnews> <earnings|trade|technology|news|market|trends|game> <slug> [title]");
  process.exit(1);
}
const path = `content/${site}/${slug}.md`;
if (existsSync(path)) { console.error(`${path} exists`); process.exit(1); }
writeFileSync(path, `---\ntitle: "${title}"\ntype: ${type}\ndate: ${today}\nsummary: ""\ndraft: true\n${extra}\n---\n\n`);
console.log(path);
