import { test, expect } from '@playwright/test';
 
test('Monitor network traffic', async ({ page }) => {
 
  // Listen to outgoing requests
  page.on('request', request => {
    console.log('REQUEST:', request.method(),
      request.url());
  });
 
  // Listen to incoming responses
  page.on('response', response => {
    console.log('RESPONSE:', response.status(),
      response.url());
  });
 
  // Open website
  await page.goto('https://example.com');
 
});