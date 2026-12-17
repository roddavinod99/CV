export const prerender = true;

export function GET() {
  return new Response(
    'User-agent: *\nAllow: /\n\nSitemap: https://roddavinod99.github.io/CV/sitemap.xml\n',
    { headers: { 'content-type': 'text/plain' } },
  );
}
