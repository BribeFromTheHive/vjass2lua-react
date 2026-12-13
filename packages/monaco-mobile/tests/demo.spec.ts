import { expect, test } from '@playwright/test';

test('demo boots with Monaco and disposes its mobile controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('.monaco-editor')).toBeVisible();
  await page.evaluate(() => {
    const surface = document.querySelector<HTMLElement>('#editor .view-lines')!;
    const bounds = surface.getBoundingClientRect();
    surface.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: bounds.left + 12, clientY: bounds.top + 12 }));
  });
  await expect(page.locator('[data-testid="touch-selection-menu"]')).toBeVisible();
  await expect(page.locator('[data-testid="touch-selection-handle-start"]')).toBeVisible();
  await page.evaluate(() => window.demoEditor.dispose());
  await expect(page.locator('[data-testid^="touch-selection-handle-"]')).toHaveCount(0);
  await expect(page.locator('[data-testid="touch-selection-menu"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('editor context menu exposes mobile selection actions', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    const surface = document.querySelector<HTMLElement>('#editor .view-lines')!;
    const bounds = surface.getBoundingClientRect();
    surface.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: bounds.left + 12, clientY: bounds.top + 12 }));
  });
  await expect(page.locator('[data-testid="touch-selection-menu"]')).toBeVisible();
  await page.getByRole('menuitem', { name: 'Select line' }).click();
  const selection = await page.evaluate(() => window.demoEditor.getSelection()?.isEmpty());
  expect(selection).toBe(false);
});

test('clipboard action uses the configured adapter and selected text', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    const surface = document.querySelector<HTMLElement>('#editor .view-lines')!;
    const bounds = surface.getBoundingClientRect();
    surface.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: bounds.left + 12, clientY: bounds.top + 12 }));
  });
  await expect(page.locator('[data-testid="touch-selection-menu"]')).toBeVisible();
  await page.getByRole('button', { name: 'More actions' }).click();
  await page.getByRole('menuitem', { name: 'Copy' }).click();
  await expect.poll(() => page.evaluate(() => window.demoClipboard)).toBe('Init');
});
