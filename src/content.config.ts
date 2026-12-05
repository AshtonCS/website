import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every post or project is one Markdown file. Add a file (or use /admin) and it
// shows up on the site — no code changes needed.

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.enum(['blog', 'doodle', 'note', 'link']),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      excerpt: z.string().optional(),
      cover: image().optional(),
      gallery: z
        .array(z.object({ image: image(), alt: z.string().default('') }))
        .default([]),
      video: z.string().optional(),
      link: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string(),
      summary: z.string(),
      order: z.number().default(0),
      image: image().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    }),
});

export const collections = { posts, projects };
