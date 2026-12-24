import { test, expect } from '@playwright/test';

test.only('Drop Down', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html'); 

const yeardropdown=page.locator('#yearbox');
await yeardropdown.focus();
await yeardropdown.selectOption({index:5});  //1920  Index

const monthdropdown=page.getByPlaceholder('Month');
await monthdropdown.selectOption('February');  //Value

const datedropdown=page.locator('//select[@ng-model="daybox"]');
await datedropdown.selectOption({label:'10'})  //Lablel

//await expect(page).toHaveTitle('Krishna');
  await page.waitForTimeout(3000);
});