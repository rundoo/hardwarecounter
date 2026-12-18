import { getCollection } from "astro:content";
import { SECTIONS } from "./lib";
export async function published() {
  const all = await getCollection("articles", (a) => !a.data.draft && a.data.type in SECTIONS);
  return all.sort((x, y) => y.data.date.getTime() - x.data.date.getTime() || x.data.title.localeCompare(y.data.title));
}
