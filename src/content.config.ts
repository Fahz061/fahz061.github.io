import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: file('src/data/projects.json'),
  schema: ({ image }) => z.object({
    order: z.number().int(),
    title: z.string(),
    artwork: image(),
    type: z.string(),
    summary: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    repository: z.url(),
    contributions: z.array(z.string()).nonempty(),
    source: z.object({ label: z.string(), url: z.url() }),
    focus: z.string(),
    demo: z.boolean().optional(),
  }),
});

export const collections = { projects };
