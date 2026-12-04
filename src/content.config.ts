// Kolekcje treści: wpisy bloga (przeniesione z WordPressa) i proste strony tekstowe.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    segment: z.enum(['b2b', 'sklep', 'both']).default('both'),
    readingMinutes: z.number().default(5),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    schema: z.array(z.any()).optional(),
    wpId: z.number().optional(),
  }),
});

const strony = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/strony' }),
  schema: z.object({ title: z.string(), updated: z.coerce.date().optional() }),
});

export const collections = { blog, strony };
