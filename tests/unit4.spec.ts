import { test } from '@playwright/test';
 
test('Create dynamic mock responses', async ({ page }) => {
 
  // Intercept the API request
  await page.route('**/api/users/*', async route => {
 
    const url = new URL(route.request().url());
    const userId = url.pathname.split('/').pop();
 
    let user;
 
    // Return different responses based on user ID
    if (userId === '1') {
      user = { id: 1, name: 'John', role: 'Admin' };
    }
    else if (userId === '2') {
      user = { id: 2, name: 'David', role: 'Tester' };
    }
    else {
      await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'User not found' })
      });
      return;
    }
 
    // Send the mock response
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(user)
    });
 
  });
 
  await page.goto('https://example.com');
 
  // Trigger the API request from the browser
  const response = await page.evaluate(async () => {
    const res = await fetch('/api/users/2');
    return await res.json();
  });
 
  console.log('API Response:', response);
 
});