import { expect, test } from 'playwright/test';

test('search restores trigger focus and handles a missing index', async ({ page }) => {
  await page.route('**/pagefind/pagefind.js', route => route.abort());
  await page.goto('./');
  const trigger = page.locator('#search-open');
  await expect(trigger).toBeVisible();
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Search site' });
  const query = dialog.getByRole('combobox');
  await expect(query).toBeFocused();
  await query.fill('quality');
  await expect(dialog.getByRole('status')).toContainText('unavailable');
  await query.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('keyboard search opens a result under /CV/ and recalls the query after navigation', async ({ page }) => {
  await page.goto('./privacy.html');
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Search site' });
  const query = dialog.getByRole('combobox');
  await expect(query).toBeFocused();
  await query.fill('xyzzyqqqq');
  await expect(dialog.getByRole('status')).toContainText('No results');
  await query.fill('quality');
  const options = dialog.getByRole('option');
  await expect(options.nth(1)).toBeVisible();
  await query.press('ArrowDown');
  await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true');
  await query.press('ArrowUp');
  await expect(options.first()).toHaveAttribute('aria-selected', 'true');
  const title = await options.first().locator('strong').innerText();
  await query.press('Enter');
  await expect(page).toHaveURL(/\/CV\/(?:[\w-]+\.html)?$/);
  await expect(page).not.toHaveURL(/privacy\.html/);
  await expect(dialog).toBeHidden();
  await page.keyboard.press('Meta+k');
  await expect(query).toBeFocused();
  await page.reload();
  await page.keyboard.press('Control+k');
  await query.press('ArrowUp');
  await expect(query).toHaveValue('quality');
  await expect(options.first()).toContainText(title);
});
