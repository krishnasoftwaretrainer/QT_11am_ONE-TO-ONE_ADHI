import { test, expect } from '@playwright/test';

test('GetByRole', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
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

test('getByText', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
   await expect(page).toHaveTitle("Swag Labs"); //Title Verification

   await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
     await page.waitForTimeout(3000);

   await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
     await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Login' }).click();
    // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');//URL Verifiction
  await expect(page).toHaveURL(/inventory/);//URL Verifiction

  //await page.getByText('Products').isVisible();
  const productstext=page.getByText('Products');
  await expect(productstext).toBeVisible();

         await page.waitForTimeout(3000);
});

test('getByLabel', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
   const usernamelocator=page.getByLabel('Username');
   await usernamelocator.fill('Krishna');

         await page.waitForTimeout(3000);
});

test('getByPlaceholder', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); //Open
   const usernamelocator=page.getByPlaceholder('First Name');
   await usernamelocator.fill('Krishna');

         await page.waitForTimeout(3000);
});

test('getByAltText', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); //Open
  const logo=page.getByAltText('image not displaying');

  await expect(logo).toBeVisible();
 //await expect(page.getByAltText('image not displaying')).toBeVisible();

  await page.waitForTimeout(3000);

  await logo.click();
 //await page.getByAltText('image not displaying').click();
  
  await page.waitForTimeout(3000);
});

test('getByTitle', async ({ page }) => {
  await page.goto('https://jqueryui.com/'); //Open
  const logo=page.getByTitle('jQuery UI').first();

  await expect(logo).toBeVisible();
 //await expect(page.getByAltText('image not displaying')).toBeVisible();

  await page.waitForTimeout(3000);

  await logo.click();
 //await page.getByAltText('image not displaying').click();
  
  await page.waitForTimeout(3000);
});

test('getByTestID', async ({ page }) => {
  await page.goto('https://www.emirates.com/in/english/book/?utm_source'); //Open
  const logo=page.getByTestId('combobox_Departure airport');
  await expect(logo).toBeVisible();
  await page.waitForTimeout(3000);
});

//Count of elements
test('Count of elements', async ({ page }) => {
  await page.goto('https://jqueryui.com/'); //Open
  const logo=page.getByTitle('jQuery UI');
  console.log('Count of elements:', await logo.count()); //2
  await page.waitForTimeout(3000);
});

test('focus', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); //Open
  const firstnamelocator=page.getByPlaceholder('First Name');
  await firstnamelocator.focus();
  await page.waitForTimeout(3000);
});
test('fill and type', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
   const usernamelocator=page.getByLabel('Username');
  //  await usernamelocator.fill('Krishna');
  //  await page.waitForTimeout(3000);
  // await usernamelocator.fill('standard_user');
await usernamelocator.type('Krishna');
   await page.waitForTimeout(3000);
   await usernamelocator.clear();
   await page.waitForTimeout(3000);
  //await usernamelocator.type('standard_user',{ delay: 100 });
  await usernamelocator.pressSequentially('secret_sauce',{ delay: 100 });
  await page.waitForTimeout(3000);
});

//CSS Selector

test('CSS Selector', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
   
  const username=page.locator('#user-name');  //ID Value
  await username.fill('sdkjfdskj');

  const password=page.locator('.input_error.form_input'); //class value
  await password.last().fill('dvhghg');

  //const login=page.locator('input'); //tag name: 3elements
  const login=page.locator('[data-test="login-button"]'); //attribute="Value"
  await login.last().click();
  await page.waitForTimeout(3000);
});

test.only('XPath', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); //Open
   
 const login=page.locator('xpath=/html/body/div/div/div[2]/div[1]/div/div/form/input');
 // const login=page.locator('//input[@id="login-button"]');
 await login.first().click();
  await page.waitForTimeout(3000);
});





