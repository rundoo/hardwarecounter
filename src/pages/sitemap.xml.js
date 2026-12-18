import { published } from "../articles";
import { SECTIONS, slugOf } from "../lib";
export async function GET({ site }) {
  const items = await published();
  const iso = (d) => d.toISOString().slice(0, 10);
  const urls = [
    { loc: "/", lastmod: items[0] && iso(items[0].data.date) },
    ...Object.values(SECTIONS).map((s) => ({ loc: s.path, lastmod: iso((items.find((a) => SECTIONS[a.data.type] === s) ?? items[0]).data.date) })),
    { loc: "/about/" },
    ...items.map((a) => ({ loc: `/articles/${slugOf(a.id)}/`, lastmod: iso(a.data.date) })),
  ];
  const body = urls.map((u) => `<url><loc>${new URL(u.loc, site)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers: { "content-type": "application/xml" } });
}
