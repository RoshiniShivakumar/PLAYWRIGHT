import { test, expect } from '@playwright/test';

test('DemoQA', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('name@example.com').fill('john.doe@example.com');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByPlaceholder('Mobile').fill('9000000000');
  await page.locator('#subjectsInput').fill('Maths');
  await page.getByRole('option', { name: 'Maths' }).click();
  await page.getByRole('checkbox', { name: 'Reading', exact: true }).check();
   await page.locator('input[type="file"]').setInputFiles('C:\PLAYWRIGHT\tests\Playwright Mock Test\assets\Screenshot 2026-05-06 125853.png');
  
  
  await page.locator('#currentAddress').pressSequentially('123 Main Street, Madurai');
  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(3000);
}); 