import { getCollection } from "astro:content";
export async function published() {
  const all = await getCollection("articles", (a) => !a.data.draft);
  return all.sort((x, y) => y.data.date.getTime() - x.data.date.getTime() || x.data.title.localeCompare(y.data.title));
}
