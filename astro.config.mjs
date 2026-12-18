// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.kernelcreativemedia.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/thanks'),
    }),
  ],
});
