#!/usr/bin/env node
// Tell Bing (which feeds ChatGPT search) and other IndexNow engines about every page of the live sites.
//   node scripts/indexnow.mjs [site ...]   (default: all three)
import { readFileSync } from "node:fs";
const key = readFileSync(new URL("../indexnow.key", import.meta.url), "utf8").trim();
const domains = { hardwarecounter: "hardwarecounter.com", lumberretailer: "lumberretailer.com", gardenretailnews: "gardenretailnews.com" };
for (const site of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(domains)) {
  const host = domains[site];
  const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }) });
  console.log(`${host}: ${urlList.length} urls, HTTP ${r.status}`);
}
