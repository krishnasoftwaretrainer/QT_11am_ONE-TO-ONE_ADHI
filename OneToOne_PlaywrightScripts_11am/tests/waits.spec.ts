import {test} from '@playwright/test';

test('Clicks', async ({page})=>{

   await page.goto('https://www.saucedemo.com/'); //Open
      
     await page.waitForSelector('#user-name');
     await page.waitForLoadState('load');
     await page.waitForURL('https://www.saucedemo.com/inventory.html');
     await page.waitForTimeout(3000);
});