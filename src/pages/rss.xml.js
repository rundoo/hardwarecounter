import rss from "@astrojs/rss";
import { published } from "../articles";
import { slugOf } from "../lib";
import { SITE } from "../sites";
export async function GET(context) {
  const items = await published();
  return rss({ title: SITE.name, description: SITE.description, site: context.site,
    items: items.map((a) => ({ title: a.data.title, pubDate: a.data.date, description: a.data.summary, link: `/articles/${slugOf(a.id)}/` })) });
}
