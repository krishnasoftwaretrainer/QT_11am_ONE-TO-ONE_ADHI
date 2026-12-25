import {test} from '@playwright/test';

test('Count Header Rows and columns', async ({page})=>{

    await page.goto('https://demoqa.com/webtables');
    
    const headerRows = await page.locator('//table/thead/tr').count();
    console.log('Header Rows:', headerRows); //1
    
    const headerColumns = await page.locator('//table/thead/tr/th').count();
    console.log('Header Columns:', headerColumns); //7
    
    await page.waitForTimeout(2000);
});

test('Count Body Rows and columns', async ({page})=>{

    await page.goto('https://demoqa.com/webtables');
    
    const bodyRows = await page.locator('//table/tbody/tr').count();
    console.log('Body Rows:', bodyRows); //3

    const bodyColumns = await page.locator('//table/tbody/tr/td').count();
    console.log('Body Columns:', bodyColumns); //21

     const bodyspecificColumns = await page.locator('//table/tbody/tr[2]/td').count();
    console.log('Body Columns:', bodyspecificColumns); //7

    await page.waitForTimeout(2000);
});

test('Read Header All columns and Specific Column', async ({page})=>{

    await page.goto('https://demoqa.com/webtables');
    
   const headerColumns = await page.locator('//table/thead/tr/th').allTextContents();
   console.log('Header Columns:', headerColumns); // All header columns

    const specificColumn = await page.locator('//table/thead/tr/th[4]').textContent(); //Email
    console.log('Specific Column:', specificColumn); // Email
    await page.waitForTimeout(2000);
});

test('Read Body All Values', async ({page})=>{

    await page.goto('https://demoqa.com/webtables');
    
   const specrowcolumn = await page.locator('//table/tbody/tr[2]/td[4]').textContent();
   console.log('Specific Row Column:', specrowcolumn); // alden@example.com

    const specificrowallcolumn = await page.locator('//table/tbody/tr[2]/td').allTextContents(); // All values in the second row
    console.log('Specific Row All Columns:', specificrowallcolumn); // Array of all values in the second row
   
    const allrowsallcolumns = await page.locator('//table/tbody/tr/td').allTextContents(); // All values in all rows
    console.log('All Rows All Columns:', allrowsallcolumns); // Array of all values in all rows
   
   
    await page.waitForTimeout(2000);
});

test.only('Read Body All Values using loop', async ({page})=>{

    await page.goto('https://demoqa.com/webtables');
    
   
    const specificrowallcolumn = page.locator('//table/tbody/tr[2]/td'); //7

    for (let i = 0; i < await specificrowallcolumn.count(); i++) {
        const cellValue = await specificrowallcolumn.nth(i).textContent();
        console.log(`Cell:`, cellValue);
    }

    console.log('Specific Row All Columns:', specificrowallcolumn); // Array of all values in the second row
   
    const allrowsallcolumns = page.locator('//table/tbody/tr/td');

    for (let i = 0; i < await allrowsallcolumns.count(); i++) {
        const cellValue = await allrowsallcolumns.nth(i).textContent();
        console.log(`Cell:`, cellValue);
    }
   
    await page.waitForTimeout(2000);
});