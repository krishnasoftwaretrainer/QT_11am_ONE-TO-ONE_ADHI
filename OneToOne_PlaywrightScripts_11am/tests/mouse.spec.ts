import {test} from '@playwright/test';

test('Clicks', async ({page})=>{

     await page.goto('https://demoqa.com/buttons'); 

     await page.locator('#doubleClickBtn').dblclick();
     await page.waitForTimeout(3000);
     await page.locator('#rightClickBtn').click({button:'right'});
     await page.waitForTimeout(3000);
     await page.locator('//button[text()="Click Me"]').click();
     await page.waitForTimeout(3000); //Hard or Manual Wait
});


test('Drag and Drop', async ({page})=>{

     await page.goto('https://demoqa.com/droppable'); 

     const source=page.locator('#draggable').first();
    const target=page.locator('#droppable').first();
    
    await source.dragTo(target);
    await page.waitForTimeout(3000);
    
});

test.only('Mouse Hover', async ({page})=>{

     await page.goto('https://www.browserstack.com/'); 

     const developers=page.locator('#developers-dd-toggle');
     await developers.first().hover();
    await page.waitForTimeout(3000);
});