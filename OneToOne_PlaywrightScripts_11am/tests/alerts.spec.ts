import {test} from '@playwright/test';

test('Simple Alert',async ({page}) => {

    await page.goto('https://demo.automationtesting.in/Alerts.html');

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    const dispalyalertbox=page.locator('//button[@onclick="alertbox()"]');
    await dispalyalertbox.click();
    await page.waitForTimeout(2000);
});

test('Confirmation Alert',async ({page}) => {

    await page.goto('https://demo.automationtesting.in/Alerts.html');

    page.on('dialog', async dialog => {
        console.log(dialog.message());
       // await dialog.accept();
       await dialog.dismiss();
    });

    const alertwithokcancel=page.locator('//a[@href="#CancelTab"]');
    await alertwithokcancel.click();

    const dispalyalertbox=page.locator('//button[@onclick="confirmbox()"]');
    await dispalyalertbox.click();
    await page.waitForTimeout(2000);
});

test.only('Prompt Alert',async ({page}) => {

    await page.goto('https://demo.automationtesting.in/Alerts.html');

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept("Playwright");
       //await dialog.dismiss();
    });

    const alertwithokcancel=page.locator('//a[@href="#Textbox"]');
    await alertwithokcancel.click();

    const dispalyalertbox=page.locator('//button[@onclick="promptbox()"]');
    await dispalyalertbox.click();

    const afteralertmsg=page.locator('#demo1');
    console.log(await afteralertmsg.innerText());
    await page.waitForTimeout(2000);
});
