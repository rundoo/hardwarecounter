import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const site = process.env.SITE || "hardwarecounter";
const source = z.object({ title: z.string(), url: z.string().url() });
const base = {
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string().max(200),
  draft: z.boolean().default(false),
};
const sourced = (t: string) => z.object({ ...base, type: z.literal(t), sources: z.array(source).default([]) });

// One schema for every site; each site's content lives in content/<site>/.
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: `./content/${site}` }),
  schema: z.discriminatedUnion("type", [
    z.object({ ...base, type: z.literal("earnings"), company: z.string(), ticker: z.string(), quarter: z.string(), sources: z.array(source).min(1) }),
    z.object({
      ...base, type: z.literal("trade"),
      links: z.array(z.object({
        title: z.string(), url: z.string().url(), publication: z.string(), published: z.coerce.date(),
        segment: z.enum(["hardware", "paint", "farm-feed", "lbm", "garden", "flooring", "all"]), take: z.string(),
      })).min(1),
    }),
    sourced("technology"), sourced("news"), sourced("market"), sourced("trends"),
    z.object({
      ...base, type: z.literal("game"),
      questions: z.array(z.object({
        q: z.string(), options: z.array(z.string()).min(2), answer: z.number().int().min(0), explain: z.string(), source: z.string().url().optional(),
      })).min(3),
    }),
  ]),
});
export const collections = { articles };
