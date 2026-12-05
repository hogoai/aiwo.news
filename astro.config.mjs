// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aiwo.news',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/search/') && !page.includes('/tools/category/') })],
});
