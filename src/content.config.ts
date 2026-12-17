import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const source = z.object({ title: z.string(), url: z.string().url() });
const base = {
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string().max(200),
  draft: z.boolean().default(false),
};

// One collection, one schema per article type. Add a type here, then a renderer in src/components/.
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.discriminatedUnion("type", [
    z.object({ ...base, type: z.literal("earnings"), company: z.string(), ticker: z.string(), quarter: z.string(), sources: z.array(source).min(1) }),
    z.object({
      ...base, type: z.literal("trade"),
      links: z.array(z.object({
        title: z.string(), url: z.string().url(), publication: z.string(), published: z.coerce.date(),
        segment: z.enum(["hardware", "paint", "farm-feed", "lbm", "garden", "flooring", "all"]), take: z.string(),
      })).min(1),
    }),
    z.object({ ...base, type: z.literal("technology"), sources: z.array(source).default([]) }),
    z.object({
      ...base, type: z.literal("game"),
      questions: z.array(z.object({
        q: z.string(), options: z.array(z.string()).min(2), answer: z.number().int().min(0), explain: z.string(), source: z.string().url().optional(),
      })).min(3),
    }),
  ]),
});
export const collections = { articles };
