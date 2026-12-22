import {test,expect} from '@playwright/test';

test('Locators Assertions',async({page})=>{

await page.goto('https://demo.automationtesting.in/Register.html');

const checkbox1=page.locator('#checkbox1');

const isVisible=await checkbox1.isVisible(); //true/false
console.log(`isVisible: ${isVisible}`); //true

const isEnabled=await checkbox1.isEnabled(); //true/false
console.log(`isEnabled: ${isEnabled}`); //true

const isChecked=await checkbox1.isChecked(); //true/false
console.log(`isChecked: ${isChecked}`); //false

const isHidden=await checkbox1.isHidden(); //true/false
console.log(`isHidden: ${isHidden}`); //false

const isDisabled=await checkbox1.isDisabled(); //true/false
console.log(`isDisabled: ${isDisabled}`); //false

const isEditable=await checkbox1.isEditable(); //true/false
console.log(`isEditable: ${isEditable}`); //true

});

test('Checkbox1 ',async({page})=>{

await page.goto('https://demo.automationtesting.in/Register.html');

const checkbox1=page.locator('#checkbox1');
await checkbox1.check();

if(await checkbox1.isVisible() && await checkbox1.isEnabled() && !await checkbox1.isChecked()){
    await checkbox1.click();
    console.log('Checkbox is clicked');
}
await page.waitForTimeout(3000);
});

test.only('Have Assertions ',async({page})=>{

await page.goto('https://demo.automationtesting.in/Register.html');

const firstname=page.getByPlaceholder('First Name');
await firstname.fill('John');

await expect(page).toHaveTitle('Register'); //Have Title Assertion
await expect(page).toHaveURL('https://demo.automationtesting.in/Register.html'); //Have URL Assertion
await expect(firstname).toHaveValue('John');  //Have Value Assertion
await expect(firstname).toHaveAttribute('placeholder','First Name'); //Have Attribute Assertion
await expect(firstname).toHaveCount(1); //Have Count Assertion
await expect(firstname).toHaveRole('textbox'); //Have Role Assertion

await page.waitForTimeout(3000);
});

