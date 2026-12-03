import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KINDS, CATEGORIES, REGIONS, TOOL_CATEGORIES, PRICING, PLATFORMS } from './consts';

// Every article (news / review / weekly) is one Markdown file in src/content/news/.
// A missing or invalid field stops the build, so nothing broken goes live.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().min(5),
    description: z.string().min(20).max(300), // one- or two-sentence summary for cards, SEO and RSS
    date: z.coerce.date(),
    kind: z.enum(KINDS).default('news'),
    category: z.enum(CATEGORIES),
    region: z.enum(REGIONS),
    tags: z.array(z.string()).default([]),
    sources: z.array(z.string().url()).min(1), // every piece must cite at least one source
    tools: z.array(z.string()).default([]), // ids of related tool pages, e.g. [deepseek]
    logoDomain: z.string().optional(), // company website domain (e.g. nvidia.com): shows the company logo on the cover
    image: z.string().optional(), // optional own/licensed image (e.g. /images/x.jpg); otherwise a generated cover is shown
    imageAlt: z.string().optional(),
    imageCredit: z.string().optional(), // required in practice when using a third-party image with a free licence
    sponsored: z.boolean().default(false), // true → "Sponsored" label (German ad-labelling rules)
    affiliated: z.boolean().default(false), // true → about our own / related product: shows a disclosure
    draft: z.boolean().default(false), // true → not published
  }),
});

// Every tool is one Markdown file in src/content/tools/.
const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    description: z.string().min(20).max(200), // one-line pitch
    website: z.string().url(),
    company: z.string(),
    country: z.string(), // e.g. "China", "France", "United States"
    region: z.enum(REGIONS),
    category: z.enum(TOOL_CATEGORIES),
    pricing: z.enum(PRICING),
    platforms: z.array(z.enum(PLATFORMS)).min(1),
    tags: z.array(z.string()).default([]),
    updated: z.coerce.date(), // date the facts on this page were last checked
    logoDomain: z.string().optional(), // domain to take the logo from, if different from the website's
    logo: z.string().optional(), // official logo file, e.g. /logos/x.svg (only from the company's press kit / with permission)
    sponsored: z.boolean().default(false), // paid listing → "Sponsored" label
    affiliated: z.boolean().default(false), // our own / related product → "Our product" disclosure
    featured: z.boolean().default(false), // shown first in "Discover AI Tools" on the homepage
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, tools };
