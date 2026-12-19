import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    description: z.string(),
    datePublished: z.string(),
    order: z.number(),
    sitemapOrder: z.number(),
    day: z.string(),
    monthYear: z.string(),
    read: z.string(),
    excerpt: z.string(),
    tags: z.array(z.string()),
    notes: z.string(),
    llms: z.string(),
  }),
});

export const collections = { blog };
