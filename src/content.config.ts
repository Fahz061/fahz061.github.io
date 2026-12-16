import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: file('src/data/projects.json'),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    type: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    repository: z.url(),
    contribution: z.string(),
    focus: z.string(),
    demo: z.boolean().optional(),
  }),
});

export const collections = { projects };
