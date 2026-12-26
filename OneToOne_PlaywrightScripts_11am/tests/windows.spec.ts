import {test,chromium} from '@playwright/test';

test('Only Page Fixture', async ({page}) => {
});

test('No Page Fixture', async ({}) => {});


test('Manual Browser Launch', async () => {

const chrobrowser=await chromium.launch({headless:false}); //Launch Chromium Browser

const browserContext=await chrobrowser.newContext(); //Create a new Browser Context

const browserpage=await browserContext.newPage();

await browserpage.goto('https://www.amazon.in/');

await browserpage.waitForTimeout(2000);
await browserpage.close();
await browserContext.close();

});

test.only('New Tabs', async () => {

const chrobrowser=await chromium.launch({headless:false}); //Launch Chromium Browser

const browserContext=await chrobrowser.newContext(); //Create a new Browser Context

const browsertab1=await browserContext.newPage();
await browsertab1.goto('https://www.amazon.in/');
await browsertab1.waitForTimeout(2000);

const browsertab2=await browserContext.newPage();
await browsertab2.goto('https://www.flipkart.com/');
await browsertab2.waitForTimeout(2000);

const browsertab3=await browserContext.newPage();
await browsertab3.goto('https://www.myntra.com/');
await browsertab3.waitForTimeout(2000);

await browsertab1.close();
await browsertab2.close();
await browsertab3.close();
await browserContext.close();


const chrobrowser1=await chromium.launch({headless:false}); //Launch Chromium Browser
const browserContext1=await chrobrowser1.newContext(); //Create a new Browser Context

const browsertab4=await browserContext1.newPage();
await browsertab4.goto('https://www.krishna.com');
await browsertab4.waitForTimeout(2000);

});