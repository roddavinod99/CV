import { test, expect } from 'playwright/test';

test('all palette choices supply colors across the portfolio', async ({ page }) => {
  for (const route of ['', 'contact', 'resume', 'privacy', 'case-study', 'hobbies', '404']) {
    await page.goto(route ? `${route}.html` : '');
    await expect(page.locator('#search-open')).toBeVisible();
    await page.locator('#theme-hint').click();
    const options = page.locator('#palette-list button');
    await expect(options).toHaveCount(34);
    const failures = await options.evaluateAll(items => {
      const issues = [];
      const root = document.documentElement;
      for (const item of items) {
        const choice = item as HTMLButtonElement;
        choice.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse' }));
        const css = getComputedStyle(root);
        if (root.dataset.palette !== choice.value || css.colorScheme !== choice.dataset.scheme ||
            !css.getPropertyValue('--bg') || !css.getPropertyValue('--ink') ||
            getComputedStyle(document.body).backgroundColor !== css.backgroundColor ||
            getComputedStyle(document.body).backgroundColor === 'rgba(0, 0, 0, 0)' ||
            root.scrollWidth > root.clientWidth) issues.push(choice.value);
      }
      return issues;
    });
    expect(failures, route || 'home').toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.locator('html')).toHaveAttribute('data-palette', 'brand-light');
  }
});

test('palette survives navigation and the new dialog keeps a single selection', async ({ page }) => {
  await page.goto('');
  await page.locator('#theme-hint').click();
  await page.getByRole('option', { name: 'Vesper' }).click();
  const initialDocument = await page.evaluate(() => performance.timeOrigin);
  await page.locator('.site-nav a[href$="contact.html"]').click();
  await expect(page).toHaveURL(/contact.html$/);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(initialDocument);
  await expect(page.locator('#theme-hint')).toContainText('Vesper');
  await page.locator('#theme-hint').click();
  await page.locator('#theme-input').fill('no such color');
  await expect(page.getByText('No matching palettes')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('#theme-hint').click();
  await expect(page.getByRole('option', { selected: true })).toHaveText('Vesper');
});
