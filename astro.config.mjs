import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://roddavinod99.github.io',
  base: '/CV',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404.html') &&
        !page.endsWith('/404') &&
        !page.endsWith('/privacy.html') &&
        !page.endsWith('/privacy'),
    }),
  ],
});
