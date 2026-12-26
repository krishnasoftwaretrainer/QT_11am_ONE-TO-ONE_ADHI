import {test} from '@playwright/test';

test('Single Frame', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Frames.html');

const singleframe=page.frameLocator('#singleframe');

await singleframe.locator('//input[@type="text"]').fill('Welcome to Playwright');

await page.waitForTimeout(2000);

});

test('Multiple Frames', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Frames.html');

const iframebtn=page.locator('//a[@href="#Multiple"]');
await iframebtn.click();
await page.waitForTimeout(2000);
const outerframe=page.frameLocator('//iframe[@src="MultipleFrames.html"]');
const innerframe=outerframe.frameLocator('//iframe[@src="SingleFrame.html"]');

await innerframe.locator('//input[@type="text"]').fill('Welcome to Inner frame');

await page.waitForTimeout(2000);

});

test.only('Page fixture', async ({page}) => {

});