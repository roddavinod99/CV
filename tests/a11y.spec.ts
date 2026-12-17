import { test, expect } from 'playwright/test';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');

// Route paths are relative to baseURL (http://localhost:4321/CV/).
const ROUTES = [
  '',
  'resume.html',
  'contact.html',
  'hobbies.html',
  'privacy.html',
  'case-study.html',
  'does-not-exist.html', // 404 page
];

test.describe('a11y', () => {
  for (const route of ROUTES) {
    test(`zero serious/critical axe violations on ${route || '/'}`, async ({ page }) => {
      await page.goto(route);
      // addScriptTag after navigation so the injected script survives page load.
      await page.addScriptTag({ path: axePath });
      const results = await page.evaluate(() => (window as any).axe.run());
      const violations = results.violations.filter(
        (v: { impact?: string | null }) => v.impact === 'serious' || v.impact === 'critical',
      );
      expect(violations).toEqual([]);
    });
  }
});
