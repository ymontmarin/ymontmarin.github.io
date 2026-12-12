import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const topic = z.enum(['geometry', 'contact', 'motion', 'learning']);

const papers = defineCollection({
  loader: file('src/data/papers.yaml'),
  schema: z.object({
    title: z.string(),
    short: z.string(),                      // label used on the People page
    authors: z.array(z.string()),          // ids from people.yaml, 'me' for Yann
    equal: z.array(z.string()).default([]), // ids with equal contribution
    type: z.enum(['article', 'inproceedings', 'misc', 'phdthesis']),
    venue: z.string(),                      // journal, conference, school, or 'Preprint'
    year: z.number(),
    topic,
    teaser: z.string(),                     // file in public/teasers/
    tldr: z.string().optional(),
    note: z.string().optional(),
    bibtex: z.string().optional(),          // overrides the generated BibTeX
    selected: z.boolean().default(false),   // shown on the home page
    links: z.record(z.string(), z.string().url()),
  }),
});

const people = defineCollection({
  loader: file('src/data/people.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),                       // name as printed in author lists
    bib: z.string().optional(),              // 'Last, First' for BibTeX when the last name has several words
    url: z.string().url().optional(),
    affiliation: z.string().optional(),
    role: z.string().optional(),             // e.g. PhD advisor
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { papers, people, blog };
