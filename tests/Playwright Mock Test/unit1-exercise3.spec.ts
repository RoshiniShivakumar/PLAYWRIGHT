
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

  await page.goto('https://demoqa.com/');

  await page.goto('https://demoqa.com/books');

  await expect(page.locator('#searchBox')).toBeVisible();

  await page.locator('#searchBox').fill('Git');

  // await expect(
  //   page.getByRole('link', { name: 'Git Pocket Guide' })
  // ).toHaveText('Wrong Book Title');

await expect(
  page.getByRole('link', { name: 'Git Pocket Guide' })
).toHaveText('Git Pocket Guide');
  
});
