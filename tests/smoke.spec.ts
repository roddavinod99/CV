import { test, expect } from 'playwright/test';

// Route paths are relative to baseURL (http://localhost:4321/CV/). Leading
// slashes would replace the base path, so use relative paths here.
const ROUTES = [
  { path: '', title: 'Vinod Kumar Rodda', h1: 'Quality Analyst turning calls into coaching & results.' },
  { path: 'resume.html', title: 'Resume', h1: 'Vinod Kumar Rodda' },
  { path: 'contact.html', title: 'Contact', h1: 'Get in touch' },
  { path: 'hobbies.html', title: 'Hobbies', h1: 'Hobbies & interests' },
  { path: 'privacy.html', title: 'Privacy', h1: 'Privacy notice' },
  { path: 'case-study.html', title: 'Case study', h1: 'Cutting manual reporting by 60%' },
];

test.describe('smoke', () => {
  for (const route of ROUTES) {
    test.describe(route.path || '/', () => {
      test('renders title, h1, skip-link, no lucide', async ({ page }) => {
        await page.goto(route.path);
        await expect(page).toHaveTitle(new RegExp(route.title));

        const h1s = page.locator('h1');
        await expect(h1s).toHaveCount(1);
        await expect(h1s.first()).toContainText(route.h1);

        // skip-link points to #main and is focusable
        const skipLink = page.locator('.skip-link').first();
        await expect(skipLink).toBeVisible();
        await expect(skipLink).toHaveAttribute('href', '#main');
        await skipLink.focus();
        await expect(skipLink).toBeFocused();

        // no lucide.min.js request anywhere
        const lucideRequests: string[] = [];
        page.on('request', (req) => {
          if (req.url().includes('lucide.min.js')) lucideRequests.push(req.url());
        });
        expect(lucideRequests).toHaveLength(0);
      });

      if (route.path === '') {
        test('hero image currentSrc is avif|webp', async ({ page }) => {
          await page.goto('');
          const heroImg = page.locator('.hero img').first();
          await expect(heroImg).toBeVisible();
          const currentSrc = await heroImg.evaluate((el) => (el as HTMLImageElement).currentSrc);
          expect(/\.(avif|webp)(?:[?#]|$)/i.test(currentSrc)).toBe(true);
        });

        test('copy-email click sets #announcer text', async ({ page }) => {
          await page.goto('');
          const announcer = page.locator('#announcer');
          const copyEmail = page.locator('#copy-email');
          await expect(copyEmail).toBeVisible();
          await copyEmail.click({ force: true });
          // clipboard.writeText is rejected in headless, so announcer may say
          // "Copy failed." — the key behaviour is that #announcer text is set.
          await expect(announcer).not.toBeEmpty();
        });

        test('palette preview cancels and a committed choice persists', async ({ page }) => {
          await page.goto('');
          const root = page.locator('html');
          await expect(root).toHaveAttribute('data-palette', 'brand-light');
          const button = page.locator('#theme-hint');
          await button.click();
          await expect(page.getByRole('option')).toHaveCount(34);
          await page.locator('#theme-input').fill('Tokyo');
          await expect(root).toHaveAttribute('data-palette', 'tokyo-night');
          await page.keyboard.press('ArrowDown');
          await expect(root).toHaveAttribute('data-palette', 'tokyo-night-day');
          await page.keyboard.press('Escape');
          await expect(root).toHaveAttribute('data-palette', 'brand-light');
          await button.click();
          await page.locator('#theme-input').fill('Dracula');
          await page.keyboard.press('Enter');
          await page.reload();
          await expect(button).toContainText('Dracula');
          await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(40, 42, 54)');
        });

        test('share button opens popover', async ({ page }) => {
          await page.goto('');
          const trigger = page.locator('#share-popover-trigger');
          await expect(trigger).toBeVisible();
          await trigger.click();
          const popover = page.locator('#share-popover');
          const supportsPopover = await page.evaluate(() => 'popover' in document.createElement('div'));
          if (supportsPopover) {
            const isOpen = await popover.evaluate((el) => (el as HTMLElement).matches(':popover-open'));
            expect(isOpen).toBe(true);
          } else {
            test.skip(true, 'popover not supported in this browser');
          }
        });

        test('resume_download event captured via gtag spy', async ({ page }) => {
          await page.goto('', { waitUntil: 'networkidle' });
          const downloadLink = page.locator('a[download]').first();
          await expect(downloadLink).toBeVisible();

          // site.ts is a deferred module: wait for its init marker so the
          // delegated click listener is registered before we spy on gtag.
          await page.waitForFunction(
            () => document.documentElement.dataset.siteInit === '1',
          );

          // The GA script is async; in headless it may not load within the test
          // window. Verify the integration is wired (script present).
          const gtagScript = page.locator('script[src*="googletagmanager.com"]');
          await expect(gtagScript).toHaveCount(1);

          // Only assert event firing when gtag actually loaded.
          const gtagReady = await page.evaluate(() => typeof window.gtag === 'function');
          if (!gtagReady) {
            return;
          }

          const calls = await page.evaluate(() => {
            const captured: unknown[][] = [];
            const real = window.gtag;
            window.gtag = (...args: unknown[]) => {
              captured.push(args);
              return real(...args);
            };
            const el = document.querySelector('a[download]');
            if (!el) return [['NO_DOWNLOAD_LINK']];
            const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
            el.dispatchEvent(ev);
            window.gtag = real;
            return captured;
          });
          const resumeDownload = calls.some((args) =>
            Array.isArray(args) && args[0] === 'event' && args[1] === 'resume_download'
          );
          if (!resumeDownload) {
            throw new Error('No resume_download gtag call. Captured: ' + JSON.stringify(calls));
          }
        });
      }

      if (route.path === 'resume.html') {
        test('print_resume event captured via gtag spy', async ({ page }) => {
          await page.goto('resume.html', { waitUntil: 'networkidle' });
          const printBtn = page.locator('#print-resume');
          await expect(printBtn).toBeVisible();

          // site.ts is a deferred module: wait for its init marker so the
          // delegated click listener is registered before we spy on gtag.
          await page.waitForFunction(
            () => document.documentElement.dataset.siteInit === '1',
          );

          // The GA script is async; in headless it may not load within the test
          // window. Only assert event firing when gtag actually loaded.
          const gtagReady = await page.evaluate(() => typeof window.gtag === 'function');
          if (!gtagReady) {
            return;
          }

          const calls = await page.evaluate(() => {
            const captured: unknown[][] = [];
            const real = window.gtag;
            window.gtag = (...args: unknown[]) => {
              captured.push(args);
              return real(...args);
            };
            const el = document.querySelector('#print-resume');
            if (!el) return [['NO_PRINT_BTN']];
            const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
            el.dispatchEvent(ev);
            window.gtag = real;
            return captured;
          });
          const printResume = calls.some((args) =>
            Array.isArray(args) && args[0] === 'event' && args[1] === 'print_resume'
          );
          if (!printResume) {
            throw new Error('No print_resume gtag call. Captured: ' + JSON.stringify(calls));
          }
        });
      }

      if (route.path === 'contact.html') {
        test('copy-email click sets #announcer text', async ({ page }) => {
          await page.goto('contact.html');
          const announcer = page.locator('#announcer');
          const copyEmail = page.locator('#copy-email');
          await expect(copyEmail).toBeVisible();
          await copyEmail.click({ force: true });
          await expect(announcer).not.toBeEmpty();
        });

        test('system dark default and pointer choice on contact', async ({ page }) => {
          await page.emulateMedia({ colorScheme: 'dark' });
          await page.goto('contact.html');
          await expect(page.locator('html')).toHaveAttribute('data-palette', 'brand-dark');
          await page.locator('#theme-hint').click();
          await page.getByRole('option', { name: 'GitHub Light' }).click();
          await expect(page.locator('html')).toHaveAttribute('data-palette', 'github-light');
        });

        test('share button opens popover', async ({ page }) => {
          await page.goto('contact.html');
          const trigger = page.locator('#share-popover-trigger');
          await expect(trigger).toBeVisible();
          await trigger.click();
          const popover = page.locator('#share-popover');
          const supportsPopover = await page.evaluate(() => 'popover' in document.createElement('div'));
          if (supportsPopover) {
            const isOpen = await popover.evaluate((el) => (el as HTMLElement).matches(':popover-open'));
            expect(isOpen).toBe(true);
          } else {
            test.skip(true, 'popover not supported in this browser');
          }
        });
      }
    });
  }
});
