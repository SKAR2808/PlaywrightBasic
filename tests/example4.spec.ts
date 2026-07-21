import {test , expect } from '@playwright/test'
test('Identifying its element using form Element', async ({page})=>{
   await page.goto('https://practice.expandtesting.com/register');
   await page.getByLabel('username').fill('Sayan123');
   await page.getByLabel('Password',{ exact: true }).fill('Password@01');
   await page.getByLabel('Confirm Password',{ exact: true }).fill('Password@01');
 //  await page.getByRole('button',{name: 'Register'}).click();
  await page.getByText('Register',{exact: true}).click();
})

test('Identifying its Title', async ({page})=>{
   await page.goto('https://jqueryui.com/tooltip/');
   await page.getByTitle('jQuery UI').first().click();
  
})