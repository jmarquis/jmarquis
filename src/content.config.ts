import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notebook = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notebook" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    tags: z
      .array(z.union([z.string(), z.number()]).transform(String))
      .nullish()
      .transform((tags) => [
        ...new Set((tags ?? []).map((tag) => tag.trim().toLowerCase())),
      ]),
  }),
});

export const collections = { notebook };
