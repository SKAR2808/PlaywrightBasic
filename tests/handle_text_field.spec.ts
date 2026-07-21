import {test , expect } from '@playwright/test'
test('Handling Text Field 1', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');
    // we need to give priority to builtin locators
    //await page.locator('#user-name').fill('standard_user');
    await page.getByRole('textbox').first().fill('Sayan');
    //await page.locator('#user-name').clear();
    await page.getByRole("textbox",{name:'password'}).fill('secret_sauce');
    //const vare = await page.getByRole("textbox",{name:'password'}).inputValue()
    //console.log(vare);
    //await page.getByRole('button',{name:'Login'}).click();
    
    // Print the input value



    //await page.close();

})

test('Handling Text Field 2', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#user-name')).toBeEnabled();
    await expect(page.locator('#user-name')).toBeEditable();
    await expect(page.locator('#user-name')).toBeEmpty();
    await page.locator('#user-name')
    await page.locator('#user-name')
    await page.locator('#user-name')

    await page.getByRole('textbox').first().fill('Sayan');
    await page.getByRole("textbox",{name:'password'}).fill('secret_sauce');
})

test('Handling Text Field 3', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/register');
    await page.getByLabel('Username').fill('Sayan898')
    await page.getByLabel('Password').first().fill('Password@01')
    await page.getByLabel('Confirm Password').last().fill('Password@01');
    await page.getByRole("button",{name: "Register"}).click();
})