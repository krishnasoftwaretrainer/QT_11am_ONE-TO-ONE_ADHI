import { test, expect } from '@playwright/test';

test('Visible Page', async ({ page }) => {
 // await page.goto('https://demo.automationtesting.in/Register.html'); 

  await page.goto('https://www.facebook.com/'); 

  await page.screenshot({path:'screenshots/sc1.png'});

  await page.waitForTimeout(3000);
});

test('Visible Page using Date.now()', async ({ page }) => {
 await page.goto('https://demo.automationtesting.in/Register.html'); 
await page.screenshot({path:`screenshots/sc_${Date.now()}.png`});

  await page.goto('https://www.facebook.com/'); 

  await page.screenshot({path:`screenshots/sc_${Date.now()}.png`});

  await page.waitForTimeout(3000);
});

test('Full Page using Date.now()', async ({ page }) => {
 //await page.goto('https://demo.automationtesting.in/Register.html'); 
await page.goto('https://www.amazon.in/');
await page.waitForTimeout(3000);

await page.screenshot({path:`screenshots/sc_${Date.now()}.png`,fullPage:false});

 await page.screenshot({path:`screenshots/sc_${Date.now()}.png`,fullPage:true});

    await page.waitForTimeout(3000);
});

test.only('Specfic Element', async ({ page }) => {
 await page.goto('https://demo.automationtesting.in/Register.html'); 
const submit=page.locator('#submitbtn');
  await submit.screenshot({path:`screenshots/sc_${Date.now()}.png`});

  await page.waitForTimeout(3000);
});
