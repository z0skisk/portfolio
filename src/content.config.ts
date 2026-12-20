import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogsCollection = defineCollection({
  loader: glob({
    base: './src/content/blogs',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    project: z.string().optional(),
  }),
});

const homeCollection = defineCollection({
  loader: glob({
    base: './src/content/home',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    timeline: z.array(z.object({
      year: z.string(),
      text: z.string(),
      textVi: z.string().optional(),
      branch: z.string().optional(),
      tag: z.string().optional(),
      link: z.object({
        label: z.string(),
        url: z.string(),
      }).optional(),
    })).optional(),
  }),
});

export const collections = {
  blogs: blogsCollection,
  home: homeCollection,
};
