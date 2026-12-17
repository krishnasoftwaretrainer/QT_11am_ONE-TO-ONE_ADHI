import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.opencart.com/index.php?route=account/login');
  //await page.pause();
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('krishna@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(3000);
  
});