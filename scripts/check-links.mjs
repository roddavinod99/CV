import { readFileSync, existsSync, statSync } from 'fs';
import { readdirSync } from 'fs';
import { extname, resolve, join, dirname, sep } from 'path';

const DIST = resolve('dist');
const BASE = 'CV';
const HOST_RE = /^(https?:|mailto:|tel:|data:)/i;

function walk(dir) {
  let results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full));
    else if (entry.isFile() && extname(full) === '.html') results.push(full);
  }
  return results;
}

function extractAttrs(html) {
  const attrs = [];
  const re = /\b(?:href|src)=["']([^"']*)["']/gi;
  let m;
  while ((m = re.exec(html))) attrs.push(m[1]);
  return attrs;
}

function hasId(html, id) {
  const re = new RegExp(' id=["\']' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\']', 'i');
  return re.test(html);
}

// Resolve an attribute value (relative or root-absolute with /CV base) to a
// path under dist. Returns null if it escapes the site.
function resolveTarget(attr, fileDir) {
  const [urlPart, hash] = attr.split('#', 2);
  let target;
  if (urlPart.startsWith('/')) {
    // Root-absolute: strip leading slash, then the /CV base.
    let rel = urlPart.slice(1);
    if (rel.startsWith(BASE + '/')) rel = rel.slice(BASE.length + 1);
    else if (rel === BASE) rel = '';
    target = rel ? resolve(DIST, rel) : DIST;
  } else {
    target = resolve(fileDir, urlPart || '.');
  }
  return { target, hash };
}

const errors = [];
const htmlFiles = walk(DIST);

for (const file of htmlFiles) {
  const relFromDist = file.slice(DIST.length + sep.length);
  const fileDir = dirname(file);
  const html = readFileSync(file, 'utf8');
  for (const attr of extractAttrs(html)) {
    if (HOST_RE.test(attr)) continue;
    const { target, hash } = resolveTarget(attr, fileDir);

    const inDist = target === DIST || target.startsWith(DIST + sep);
    if (!inDist) {
      errors.push(`${relFromDist}: escapes dist: ${attr}`);
      continue;
    }
    if (!existsSync(target)) {
      errors.push(`${relFromDist}: missing target: ${attr}`);
      continue;
    }

    if (hash) {
      // Same-page fragment (target is a dir or no urlPart) → check current file.
      let targetHtml;
      const targetStat = statSync(target);
      if (targetStat.isDirectory() || extname(target) !== '.html') {
        targetHtml = html;
      } else {
        targetHtml = readFileSync(target, 'utf8');
      }
      if (!hasId(targetHtml, hash)) {
        const targetRel = targetStat.isDirectory()
          ? relFromDist
          : target.slice(DIST.length + sep.length);
        errors.push(`${relFromDist}: missing fragment #${hash} in ${targetRel}`);
      }
    }
  }
}

// --- Sitemap validation --------------------------------------------------
// Every <loc> in dist/sitemap.xml must point at a file that exists in dist.
const sitemapFile = join(DIST, 'sitemap.xml');
if (existsSync(sitemapFile)) {
  const xml = readFileSync(sitemapFile, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!locs.length) {
    errors.push('sitemap.xml: no <loc> entries found');
  }
  for (const loc of locs) {
    let rel = new URL(loc).pathname.slice(1);
    if (rel.startsWith(BASE + '/')) rel = rel.slice(BASE.length + 1);
    else if (rel === BASE) rel = '';
    const target = rel ? resolve(DIST, rel) : DIST;
    if (!existsSync(target)) {
      errors.push(`sitemap.xml: listed URL does not exist in build: ${loc}`);
    }
  }
  console.log(`check-links: sitemap.xml lists ${locs.length} URLs, all resolve.`);
}

if (errors.length) {
  console.error('check-links failed:');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(`check-links OK: ${htmlFiles.length} HTML files, 0 broken links/fragments.`);
