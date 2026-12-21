import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    label: z.string(),
    challenge: z.string(),
    solution: z.string(),
    results: z.array(z.string()),
    summary: z.string(),
    role: z.string(),
    sector: z.string().optional(),
    period: z.string(),
    status: z.enum(['in-progress', 'published']),
    order: z.number(),
    tags: z.array(z.string()).default([]),
    flow: z.object({ title: z.string(), steps: z.array(z.object({ title: z.string(), text: z.string() })), lane: z.string().optional() }).optional(),
    versions: z.array(z.object({ date: z.string(), text: z.string() })).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { cases };
