import type { APIRoute } from 'astro';

export const prerender = true;

/**
 * Pages that carry `noindex` and therefore must stay out of the sitemap.
 */
const NOINDEX = new Set(['404', 'privacy']);

/**
 * Every page module under src/pages. Globbing the pages keeps this sitemap
 * in sync with the file system instead of duplicating a hand-written list.
 */
const pageModules = import.meta.glob('../pages/**/*.astro');

function slugFromPath(file: string): string {
  // Glob keys vary by Vite version: './x.astro', '../pages/x.astro' or
  // '/src/pages/x.astro'. Normalise to the path below src/pages.
  const normalized = file.replace(/^\.\//, '');
  const match = normalized.match(/(?:^|\/)pages\/(.+)\.astro$/);
  return match ? match[1] : normalized.replace(/\.astro$/, '');
}

/**
 * astro.config.mjs sets `build.format: 'file'`, so Astro emits one HTML file
 * per page: index.astro -> /, resume.astro -> /resume.html.
 */
function publicPath(slug: string): string {
  if (slug === 'index') return '/';
  if (slug.endsWith('/index')) return `/${slug.slice(0, -'index'.length)}`;
  return `/${slug}.html`;
}

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://roddavinod99.github.io')).origin;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  const paths = Object.keys(pageModules)
    .map(slugFromPath)
    .filter((slug) => !NOINDEX.has(slug) && !slug.startsWith('_'))
    .map(publicPath)
    .sort();

  const urls = paths
    .map((path) => `  <url>\n    <loc>${origin}${base}${path}</loc>\n  </url>`)
    .join('\n');

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
