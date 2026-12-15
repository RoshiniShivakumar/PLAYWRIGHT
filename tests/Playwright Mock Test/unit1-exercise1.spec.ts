import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto(' https://demoqa.com/');

  await expect(page).toHaveURL('https://demoqa.com/');
  await expect(page).toHaveTitle(/demosite/);
  await page.getByText('Elements').click();
  // await page.goto('https://demoqa.com/elements');
  await expect(page).toHaveURL('https://demoqa.com/elements');
  await page.pause();
}); 