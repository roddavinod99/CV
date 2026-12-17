import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://roddavinod99.github.io',
  base: '/CV',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // The sitemap is emitted by src/pages/sitemap.xml.ts: @astrojs/sitemap always
  // writes sitemap-index.xml + sitemap-0.xml and derives URLs from route paths
  // (/resume) instead of the built files (/resume.html), which would break the
  // canonical /CV/sitemap.xml URL.
});
