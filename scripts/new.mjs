#!/usr/bin/env node
// Scaffold an article: node scripts/new.mjs <earnings|trade|technology|game> <slug> ["Title"]
import { writeFileSync, existsSync } from "node:fs";
const [type, slug, title = "Untitled"] = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);
const extra = {
  earnings: `company: ""\nticker: ""\nquarter: ""\nsources:\n  - title: ""\n    url: ""`,
  trade: `links:\n  - title: ""\n    url: ""\n    publication: ""\n    published: ${today}\n    segment: all\n    take: ""`,
  technology: `sources: []`,
  game: `questions:\n  - q: ""\n    options: ["", "", "", ""]\n    answer: 0\n    explain: ""\n    source: ""`,
}[type];
if (!extra || !slug) { console.error("usage: node scripts/new.mjs <earnings|trade|technology|game> <slug> [title]"); process.exit(1); }
const path = `src/content/articles/${slug}.md`;
if (existsSync(path)) { console.error(`${path} exists`); process.exit(1); }
writeFileSync(path, `---\ntitle: "${title}"\ntype: ${type}\ndate: ${today}\nsummary: ""\ndraft: true\n${extra}\n---\n\n`);
console.log(path);
