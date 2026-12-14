import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    /** Headline shown on the page (H1). */
    title: z.string(),
    /** <title> tag, ≤ 60 characters. */
    seoTitle: z.string().max(60),
    /** Meta description, ≤ 155 characters. */
    description: z.string().max(155),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Ian Black'),
    /** OG image key in public/og/ or absolute path. */
    image: z.string().default('/og/blog.png'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
