#!/usr/bin/env node
// Build every site and check it: content rules, internal links, and mobile layout.
//   node scripts/check.mjs [site ...]      (default: all three)
// Screenshots of every checked page at phone width land in .check/shots/<site>/.
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, existsSync, rmSync, mkdirSync, cpSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { join, extname } from "node:path";
import { chromium } from "playwright";

const ALL = ["hardwarecounter", "lumberretailer", "gardenretailnews"];
const sites = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const PHONES = [{ name: "iphone", width: 390, height: 844, mobile: true }, { name: "small", width: 360, height: 740, mobile: true }, { name: "desktop", width: 1280, height: 900, mobile: false }];
const errors = [];
const fail = (site, msg) => errors.push(`${site}: ${msg}`);

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

function contentChecks(site) {
  const dir = `content/${site}`;
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const text = readFileSync(join(dir, f), "utf8");
    if (/[—–]/.test(text)) fail(site, `${f}: em or en dash`);
    const type = text.match(/^type:\s*(\w+)/m)?.[1];
    if (["earnings", "technology", "news", "market", "trends"].includes(type) && !/^sources:\s*\n\s*-/m.test(text))
      fail(site, `${f}: ${type} article without sources`);
  }
}

function linkChecks(site, out) {
  const html = walk(out).filter((f) => f.endsWith(".html"));
  for (const f of html) {
    const body = readFileSync(f, "utf8");
    for (const [, href] of body.matchAll(/href="(\/[^"#?]*)/g)) {
      const p = join(out, href);
      if (!existsSync(p) && !existsSync(join(p, "index.html"))) fail(site, `${f.slice(out.length)} links to missing ${href}`);
    }
  }
  return html.map((f) => f.slice(out.length).replace(/index\.html$/, ""));
}

// Pages to look at on a phone: home, every section, about, 404, and the newest article of each type.
function pickPages(site, out, pages) {
  const want = new Set(["/", "/about/", "/404.html"]);
  for (const p of pages) if (/^\/[^/]+\/$/.test(p) && !p.startsWith("/articles")) want.add(p);
  const newest = {};
  for (const f of readdirSync(`content/${site}`).filter((f) => f.endsWith(".md"))) {
    const t = readFileSync(`content/${site}/${f}`, "utf8");
    if (/^draft:\s*true/m.test(t)) continue;
    const type = t.match(/^type:\s*(\w+)/m)?.[1], date = t.match(/^date:\s*(\S+)/m)?.[1] ?? "";
    if (!newest[type] || date > newest[type].date) newest[type] = { date, path: `/articles/${f.replace(/\.md$/, "")}/` };
  }
  for (const { path } of Object.values(newest)) if (pages.includes(path)) want.add(path);
  return [...want];
}

function serve(root) {
  const types = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".js": "text/javascript", ".xml": "application/xml" };
  return new Promise((res) => {
    const srv = createServer((req, r) => {
      let p = join(root, decodeURIComponent(req.url.split("?")[0]));
      if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
      if (!existsSync(p)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" });
      r.end(readFileSync(p));
    }).listen(0, () => res(srv));
  });
}

async function mobileChecks(site, out, pages, browser) {
  const srv = await serve(out);
  const base = `http://127.0.0.1:${srv.address().port}`;
  mkdirSync(`.check/shots/${site}`, { recursive: true });
  for (const phone of PHONES) {
    const ctx = await browser.newContext({ viewport: { width: phone.width, height: phone.height }, deviceScaleFactor: 1, isMobile: phone.mobile, hasTouch: phone.mobile });
    const page = await ctx.newPage();
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: "load", timeout: 20000 }); await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const bad = [];
        if (document.documentElement.scrollWidth > W + 1) bad.push(`page scrolls sideways (${document.documentElement.scrollWidth}px > ${W}px)`);
        for (const el of document.querySelectorAll("body *")) {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") continue;
          const b = el.getBoundingClientRect();
          if (!b.width || !b.height) continue;
          const scroller = el.closest("[data-scroll-x]") || (["auto", "scroll"].includes(getComputedStyle(el.parentElement).overflowX) ? el.parentElement : null);
          if (!scroller && (b.right > W + 1 || b.left < -1) && !el.closest("svg")) bad.push(`<${el.tagName.toLowerCase()} class="${el.className}"> overflows (${Math.round(b.left)}..${Math.round(b.right)})`);
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (own && parseFloat(cs.fontSize) < 12 && !el.closest("svg")) bad.push(`<${el.tagName.toLowerCase()}> text at ${cs.fontSize}: "${el.textContent.trim().slice(0, 30)}"`);
        }
        for (const a of document.querySelectorAll("header a, nav a, button")) {
          const b = a.getBoundingClientRect();
          if (b.width && b.height < 24) bad.push(`tap target too small (${Math.round(b.height)}px): "${a.textContent.trim().slice(0, 30)}"`);
        }
        // Text runs that sit on top of each other (each text node's own box, so nested elements don't count).
        const runs = [];
        const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (tw.nextNode()) {
          const n = tw.currentNode;
          if (!n.textContent.trim() || n.parentElement.closest("svg,script,style")) continue;
          const r = document.createRange(); r.selectNodeContents(n);
          for (const b of r.getClientRects()) if (b.width > 2 && b.height > 2) runs.push({ b, t: n.textContent.trim().slice(0, 24) });
        }
        for (let i = 0; i < runs.length; i++) for (let j = i + 1; j < runs.length; j++) {
          const a = runs[i].b, c = runs[j].b;
          const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
          if (ox > 4 && oy > Math.min(a.height, c.height) * 0.4) bad.push(`text overlaps: "${runs[i].t}" / "${runs[j].t}"`);
        }
        for (const t of document.querySelectorAll("svg text")) {
          const h = t.getBoundingClientRect().height;
          if (h && h < 10) bad.push(`chart label too small to read (${h.toFixed(1)}px): "${t.textContent.trim()}"`);
        }
        if (!document.querySelector("meta[name=viewport]")) bad.push("no viewport meta");
        return [...new Set(bad)].slice(0, 8);
      });
      for (const m of r) fail(site, `${phone.name} ${path}: ${m}`);
      const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_").replace(".html", "");
      await page.screenshot({ path: `.check/shots/${site}/${phone.name}-${name}.png`, fullPage: false });
    }
    await ctx.close();
  }
  srv.close();
}

rmSync(".check", { recursive: true, force: true });
const browser = await chromium.launch();
for (const site of sites) {
  const t = Date.now();
  contentChecks(site);
  execSync("rm -rf .astro dist && npx astro build", { env: { ...process.env, SITE: site }, stdio: "pipe" });
  const out = `.check/${site}`;
  cpSync("dist", out, { recursive: true });
  const pages = linkChecks(site, out);
  for (const f of ["sitemap.xml", "robots.txt", "rss.xml", "llms.txt", "llms-full.txt", readFileSync("indexnow.key", "utf8").trim() + ".txt"])
    if (!existsSync(join(out, f))) fail(site, `missing /${f}`);
  const arts = pages.filter((p) => p.startsWith("/articles/"));
  for (const f of ["llms.txt", "llms-full.txt"]) {
    const t = existsSync(join(out, f)) ? readFileSync(join(out, f), "utf8") : "";
    const missing = arts.filter((p) => !t.includes(p));
    if (missing.length) fail(site, `${f} is missing ${missing.length} article(s), e.g. ${missing[0]}`);
  }
  if (!/GPTBot[\s\S]*ClaudeBot[\s\S]*PerplexityBot[\s\S]*Sitemap:/.test(readFileSync(join(out, "robots.txt"), "utf8"))) fail(site, "robots.txt does not name the AI crawlers and sitemap");
  const inMap = (readFileSync(join(out, "sitemap.xml"), "utf8").match(/<loc>/g) || []).length;
  if (inMap < pages.filter((p) => p.startsWith("/articles/")).length) fail(site, `sitemap lists ${inMap} urls, fewer than the articles built`);
  const sample = pickPages(site, out, pages);
  await mobileChecks(site, out, sample, browser);
  console.log(`${site}: ${pages.length} pages built, ${sample.length} checked at 3 sizes (${((Date.now() - t) / 1000).toFixed(1)}s)`);
}
await browser.close();
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => "  " + e).join("\n"));
  process.exit(1);
}
console.log("all checks passed");
