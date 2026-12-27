import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cheatsheets = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './src/content/cheatsheets',
    // Sem isto, o id padrão vem do campo slug e pt/en/es do mesmo cheatsheet colidem.
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    // pt fica na raiz de cheatsheets/; traduções em cheatsheets/en/ e cheatsheets/es/
    locale: z.enum(['pt', 'en', 'es']).default('pt'),
    category: z.string(),
    level: z.enum([
      'Iniciante', 'Intermediário', 'Avançado',
      'Beginner', 'Intermediate', 'Advanced',
      'Principiante', 'Intermedio', 'Avanzado',
    ]),
    description: z.string(),
    tags: z.array(z.string()),
    version: z.string().optional(),
    updatedAt: z.coerce.date(),
    contributors: z.array(z.string()).default([]),
  }),
});

export const collections = { cheatsheets };
