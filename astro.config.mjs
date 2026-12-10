import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mydevhouse.dev',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }),
    }),
  ],
});
