import { test, expect } from '@playwright/test';

test('browser navigations', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 
await page.waitForTimeout(2000);
  await page.goto('https://www.saucedemo.com/'); 
await page.waitForTimeout(2000);
  await page.goto('https://www.facebook.com/'); 

  await page.goBack();
  await page.waitForTimeout(2000);

  await page.goBack();
  await page.waitForTimeout(2000);

  await page.goForward();
  await page.waitForTimeout(2000);

  await page.goForward();
await page.waitForTimeout(2000);

  await page.reload();

  await page.waitForTimeout(3000);
});
