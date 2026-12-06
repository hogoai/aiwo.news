// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Redirect pages for moved tool sub-categories (see MOVED_TOOL_SUBCATEGORIES in src/consts.ts)
const MOVED = ['/tools/agents/customer-service/', '/tools/writing/legal/'];

export default defineConfig({
  site: 'https://aiwo.news',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/search/') && !page.includes('/tools/category/') && !MOVED.some((m) => page.endsWith(m)) })],
});
