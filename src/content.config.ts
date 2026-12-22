import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cheatsheets = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/cheatsheets' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    level: z.enum(['Iniciante', 'Intermediário', 'Avançado']),
    description: z.string(),
    tags: z.array(z.string()),
    version: z.string().optional(),
    updatedAt: z.coerce.date(),
    contributors: z.array(z.string()).default([]),
  }),
});

export const collections = { cheatsheets };
