import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

test('Environment File', async ({ page }) => {
    //await page.goto('https://www.saucedemo.com/');
    //await page.goto('/');
    
 await page.goto(process.env.URL!);
   await expect(page).toHaveTitle("Swag Labs"); //Title Verification

   await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
     await page.waitForTimeout(3000);

   await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
     await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Login' }).click();
    // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');//URL Verifiction
await expect(page).toHaveURL(/inventory/);//URL Verifiction

         await page.waitForTimeout(3000);
});