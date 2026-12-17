import { execSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import { join } from 'path';

const BASE = 'http://localhost:4321/CV/';
const PAGES = ['', 'resume.html', 'contact.html', 'hobbies.html'];
const TMP = fs.mkdtempSync(join(os.tmpdir(), 'lh-'));

// Budgets (Global Constraints, plan):
//   home: Performance >= 90, LCP <= 2.5s, CLS <= 0.05, total <= 600 KiB
//   subpages: Performance >= 85
const BUDGETS = {
  '': { perf: 90, lcp: 2.5, cls: 0.05, bytes: 600 * 1024 },
  'resume.html': { perf: 85 },
  'contact.html': { perf: 85 },
  'hobbies.html': { perf: 85 },
};

function msToSeconds(display) {
  const m = String(display).match(/([\d.]+)\s*s/);
  return m ? Number(m[1]) : null;
}

function bytesFromDisplay(display) {
  const m = String(display).match(/([\d.]+)\s*(KiB|MiB|KB|MB)/);
  if (!m) return null;
  const v = Number(m[1]);
  const mult = m[2] === 'MiB' || m[2] === 'MB' ? 1024 * 1024 : 1024;
  return v * mult;
}

let exitCode = 0;
const rows = [];

for (const page of PAGES) {
  const url = BASE + page;
  const out = join(TMP, `lh-${page.replace(/\//g, '_') || 'index'}.json`);
  try {
    const stdout = execSync(
      `npx --yes lighthouse "${url}" --output=json --output-path="${out}" --quiet --chrome-flags="--headless --no-sandbox --disable-gpu"`,
      { maxBuffer: 50 * 1024 * 1024, timeout: 240 * 1000 },
    );
    const report = JSON.parse(fs.readFileSync(out, 'utf8'));
    const cats = report.categories;
    const audits = report.audits;

    const perf = Math.round((cats.performance?.score ?? 0) * 100);
    const a11y = Math.round((cats.accessibility?.score ?? 0) * 100);
    const seo = Math.round((cats.seo?.score ?? 0) * 100);
    const lcpDisplay = audits['largest-contentful-paint']?.displayValue;
    const clsDisplay = audits['cumulative-layout-shift']?.displayValue;
    const bytesDisplay = audits['total-byte-weight']?.displayValue;
    const lcp = msToSeconds(lcpDisplay);
    const cls = Number(clsDisplay);
    const bytes = bytesFromDisplay(bytesDisplay);

    rows.push({ page: page || '/', perf, a11y, seo, lcp: lcpDisplay, cls: clsDisplay, bytes: bytesDisplay });

    const b = BUDGETS[page];
    const fails = [];
    if (b.perf && perf < b.perf) fails.push(`perf ${perf}<${b.perf}`);
    if (b.lcp && lcp !== null && lcp > b.lcp) fails.push(`LCP ${lcp}s>${b.lcp}s`);
    if (b.cls && cls !== null && cls > b.cls) fails.push(`CLS ${cls}>${b.cls}`);
    if (b.bytes && bytes !== null && bytes > b.bytes) fails.push(`bytes ${bytes}>${b.bytes}`);

    if (fails.length) {
      console.log(`BUDGET FAIL ${page || '/'}: ${fails.join(', ')}`);
      exitCode = 1;
    } else {
      console.log(`BUDGET OK   ${page || '/'}: perf ${perf}, LCP ${lcpDisplay}, CLS ${clsDisplay}, bytes ${bytesDisplay}`);
    }
  } catch (err) {
    console.error(`Lighthouse failed for ${url}: ${err.message}`);
    exitCode = 1;
  }
}

console.log('\nLighthouse summary:');
console.log(' page       perf  a11y  seo   LCP       CLS       bytes');
for (const r of rows) {
  console.log(` ${r.page.padEnd(10)} ${String(r.perf).padEnd(5)} ${String(r.a11y).padEnd(5)} ${String(r.seo).padEnd(5)} ${String(r.lcp).padEnd(9)} ${String(r.cls).padEnd(9)} ${r.bytes}`);
}

fs.rmSync(TMP, { recursive: true, force: true });
process.exit(exitCode);
