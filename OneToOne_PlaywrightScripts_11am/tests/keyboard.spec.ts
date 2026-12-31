import {test} from '@playwright/test';

test('KeyBoard: Vertical and Horizontal Scrolling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 

await page.waitForTimeout(2000);

  await page.keyboard.press('ArrowDown'); //upt to Down +
  await page.waitForTimeout(2000);
  await page.keyboard.press('ArrowUp'); //upt to Down +
   await page.waitForTimeout(2000);

   await page.keyboard.press('ArrowRight'); //upt to Down +
    await page.waitForTimeout(2000);

   await page.keyboard.press('ArrowLeft'); //upt to Down +
  
   await page.keyboard.press('End'); //upt to Down +
    await page.waitForTimeout(2000);

    await page.keyboard.press('Home'); //upt to Down +
    await page.waitForTimeout(2000);

  await page.waitForTimeout(3000);
});

test('Enter,Tab', async ({page})=>{

     await page.goto('https://www.saucedemo.com/'); //Open
      
     await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
//await page.waitForTimeout(3000);

    // await page.keyboard.press('Tab');
      
       await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
       await page.waitForTimeout(3000);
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