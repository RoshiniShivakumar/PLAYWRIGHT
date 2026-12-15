import { test, expect } from '@playwright/test';

test('has title', async ({browser}) => {
const context1 = await browser.newContext();
const page1 = await context1.newPage();
  await page1.goto('https://demoqa.com/');
  await page1.goto('https://demoqa.com/automation-practice-form');
  await page1.locator('#firstName').fill('John');
  await expect(page1.locator('#firstName')).toHaveValue('John');
  await page1.waitForTimeout(3000);
  await context1.close();

  const context2 = await browser.newContext();
  const page2 = await context2.newPage();
  await page2.goto('https://demoqa.com/');
  await page2.goto('https://demoqa.com/automation-practice-form');
  await page2.locator('#firstName').fill('');
  await expect(page2.locator('#firstName')).toHaveValue('');
  await page2.waitForTimeout(3000);
  await context2.close();
}); 