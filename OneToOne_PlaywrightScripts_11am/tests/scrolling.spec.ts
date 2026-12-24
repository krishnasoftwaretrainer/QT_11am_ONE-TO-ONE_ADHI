
import { test, expect } from '@playwright/test';

test('Auto Scrolling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 

  const submit=page.locator('#submitbtn');
  await submit.click();

  await page.waitForTimeout(3000);
});

test('Mouse: Vertical and Horizontal Scrolling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 

await page.waitForTimeout(2000);

  await page.mouse.wheel(0,200); //upt to Down +
  await page.waitForTimeout(2000);
   await page.mouse.wheel(0,-200); //Down to Up -
 await page.waitForTimeout(2000);

   await page.mouse.wheel(200,0); //Left to Right +
  await page.waitForTimeout(2000);

   await page.mouse.wheel(-200,0); //Right to Left -
 
  await page.waitForTimeout(3000);
});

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

test.only('ScrollIntoView', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 

  const submit=page.locator('#submitbtn');
  await submit.scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
  await submit.click();
  await page.waitForTimeout(3000);
});
