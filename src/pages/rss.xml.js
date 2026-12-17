import rss from "@astrojs/rss";
import { published } from "../articles";
import { slugOf } from "../lib";
export async function GET(context) {
  const items = await published();
  return rss({ title: "Hardware Counter", description: "News and analysis for independent supply store owners.", site: context.site,
    items: items.map((a) => ({ title: a.data.title, pubDate: a.data.date, description: a.data.summary, link: `/articles/${slugOf(a.id)}/` })) });
}
