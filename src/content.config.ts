import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const labelledItem = z.object({
  label: z.string(),
  description: z.string(),
});

const summaryCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/summary' }),
  schema: labelledItem,
});

const skillsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/skills' }),
  schema: labelledItem,
});

const experienceCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experience' }),
  schema: z.object({
    company: z.object({
      name: z.string(),
      position: z.string(),
      location: z.string(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
    }),
    breakAfter: z.boolean().optional(),
    projects: z.array(
      z.object({
        clientName: z.string(),
        skills: z.array(z.string()).optional(),
        responsibilities: z.array(
          z.object({
            text: z.string(),
            emphasis: z.array(z.tuple([z.number(), z.number()])).optional(),
          }),
        ),
      }),
    ),
  }),
});

export const collections = {
  summary: summaryCollection,
  skills: skillsCollection,
  experience: experienceCollection,
};
