import {test} from '@playwright/test';

test('Enter,Tab', async ({page})=>{

     await page.goto('https://www.saucedemo.com/'); //Open
      
     await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
//await page.waitForTimeout(3000);

     await page.keyboard.press('Tab');
      
       await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
     await page.keyboard.press('Enter');
         await page.waitForTimeout(3000);
    
});

test.only('Ctrl+A, Ctrl+C, Ctrl+V', async ({page})=>{

     await page.goto('https://www.saucedemo.com/'); //Open
      
     await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');

    await page.keyboard.press('Control+A');
     await page.keyboard.press('Control+C');
      await page.waitForTimeout(3000);
     await page.keyboard.press('Tab');
       await page.keyboard.press('Control+V');
    
     await page.keyboard.press('Enter');
         await page.waitForTimeout(3000);
    
});