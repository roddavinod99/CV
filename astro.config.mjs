import { defineConfig } from 'astro/config';
import { readFile } from 'node:fs/promises';

// Dev uses the index from the last build. Accept only Pagefind asset paths,
// including when Astro has already stripped the configured base.
const searchAssets = {
  name: 'local-pagefind',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        const match = /^\/(?:CV\/)?pagefind\/((?:(?:fragment|index)\/)?[\w-]+(?:\.[\w-]+)+)$/.exec(path);
        if (!match || !['GET', 'HEAD'].includes(req.method)) return next();
        const file = match[1];
        try {
          const data = await readFile(new URL(`./dist/pagefind/${file}`, import.meta.url));
          const types = { js: 'text/javascript', json: 'application/json', css: 'text/css' };
          res.setHeader('Content-Type', types[file.split('.').pop()] ?? 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-store');
          res.end(req.method === 'HEAD' ? undefined : data);
        } catch (error) {
          if (error.code !== 'ENOENT') return next(error);
          res.statusCode = 404;
          res.end('Run npm run build to generate the search index.');
        }
      });
    },
  },
};

export default defineConfig({
  site: 'https://roddavinod99.github.io',
  base: '/CV',
  output: 'static',
  // In dev accept both /CV and Pagefind's published home URL /CV/.
  trailingSlash: process.env.NODE_ENV === 'development' ? 'ignore' : 'never',
  build: { format: 'file' },
  markdown: { shikiConfig: { theme: 'css-variables' } },
  integrations: [searchAssets],
  // The sitemap is emitted by src/pages/sitemap.xml.ts: @astrojs/sitemap always
  // writes sitemap-index.xml + sitemap-0.xml and derives URLs from route paths
  // (/resume) instead of the built files (/resume.html), which would break the
  // canonical /CV/sitemap.xml URL.
});
