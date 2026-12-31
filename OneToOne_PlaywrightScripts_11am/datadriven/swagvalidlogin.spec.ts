import { test, expect } from '@playwright/test';
import loginData from '../datadriven/swagvaliddata.json';
import dotenv from 'dotenv';
dotenv.config({ path: './datadriven/.env' });

test('Valid login - SauceDemo', async ({ page }) => {
  await page.goto(process.env.URL!);

  await page.locator('[data-test="username"]').fill(loginData.username);
  await page.locator('[data-test="password"]').fill(loginData.password);

  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});
