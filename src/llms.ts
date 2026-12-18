import { published } from "./articles";
import { SECTIONS, SEGMENTS, fmt, href } from "./lib";
import { SITE } from "./sites";

type A = Awaited<ReturnType<typeof published>>[number];
const abs = (site: URL, p: string) => new URL(p, site).href;

function sources(a: A): string[] {
  const d: any = a.data;
  if (d.type === "trade") return d.links.map((l: any) => `- [${l.title}](${l.url}), ${l.publication}, ${fmt(l.published)} (${SEGMENTS[l.segment] ?? l.segment}): ${l.take}`);
  if (d.type === "game") return d.questions.map((q: any, i: number) => `${i + 1}. ${q.q} Answer: ${q.options[q.answer]}. ${q.explain} Source: ${q.source}`);
  return (d.sources ?? []).map((s: any) => `- [${s.title}](${s.url})`);
}

export async function llmsIndex(site: URL) {
  const items = await published();
  const out = [`# ${SITE.name}`, "", `> ${SITE.description} Made by Rundoo (https://rundoo.ai/).`, "",
    `Every article cites its sources. Full text of every article: ${abs(site, "/llms-full.txt")}`, ""];
  for (const [type, s] of Object.entries(SECTIONS)) {
    const list = items.filter((a) => a.data.type === type);
    if (!list.length) continue;
    out.push(`## ${s.name}`, "", `${abs(site, s.path)}`, "");
    for (const a of list) out.push(`- [${a.data.title}](${abs(site, href(a))}) (${fmt(a.data.date)}): ${a.data.summary}`);
    out.push("");
  }
  out.push("## About", "", `- [About ${SITE.name}](${abs(site, "/about/")})`, `- [RSS](${abs(site, "/rss.xml")})`, `- [Sitemap](${abs(site, "/sitemap.xml")})`, "");
  return out.join("\n");
}

export async function llmsFull(site: URL) {
  const items = await published();
  const out = [`# ${SITE.name}`, "", `> ${SITE.description} Made by Rundoo (https://rundoo.ai/).`, ""];
  for (const a of items) {
    const d: any = a.data;
    out.push("---", "", `## ${d.title}`, "", `${abs(site, href(a))}`, `${SECTIONS[d.type].name}, ${fmt(d.date)}${d.company ? `, ${d.company} (${d.ticker}) ${d.quarter}` : ""}`, "", d.summary, "");
    if (a.body?.trim()) out.push(a.body.trim(), "");
    const src = sources(a);
    if (src.length) out.push(d.type === "trade" ? "### Links" : d.type === "game" ? "### Questions" : "### Sources", "", ...src, "");
  }
  return out.join("\n");
}
