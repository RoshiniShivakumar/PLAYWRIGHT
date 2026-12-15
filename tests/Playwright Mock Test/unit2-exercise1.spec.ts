
import { test, expect } from '@playwright/test';

test('Verify Text Box form', async ({ page }) => {

  await page.goto('https://demoqa.com/text-box');

  // Verify page title
  await expect(page).toHaveTitle('demosite');

  // Fill form fields
  await page.getByPlaceholder('Full Name').fill('John Doe');
  await page.locator('[placeholder="name@example.com"]').fill('John@example.com');
  await page.getByRole('textbox', { name: 'Current Address' }).fill('123 Main St, Anytown, USA');
  await page.locator('xpath=//*[@id="permanentAddress"]').fill('Madurai');

  // Verify all form fields are visible
  await expect(page.getByPlaceholder('Full Name')).toBeVisible();
  await expect(page.getByPlaceholder('name@example.com')).toBeVisible();
  await expect(page.locator('#currentAddress')).toBeVisible();
  await expect(page.locator('#permanentAddress')).toBeVisible();
  await expect(page.locator('#submit')).toBeVisible();

  // Verify Submit button is enabled
  await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();

  // Submit form
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify submitted values
  await expect(page.locator('#output')).toContainText('John Doe');
  await expect(page.locator('#output')).toContainText('John@example.com');
  await expect(page.locator('#output')).toContainText('123 Main St, Anytown, USA');
  await expect(page.locator('#output')).toContainText('Madurai');

});
