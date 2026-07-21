import {test , expect } from '@playwright/test'

test.describe('All Test Describe',()=>{
test.beforeEach(async({page})=>{
   await page.goto('https://www.saucedemo.com/');
})
test.afterEach(async({page})=>{
    await page.close();
})

test('Login To Source Demo 1', async ({page})=>{
    

    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox',{name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();


})
test('Login To Source Demo 2', async ({page})=>{
  

    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox',{name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
  

})
test('Login To Source Demo 3', async ({page})=>{
   

    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox',{name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
    

})
test('Login To Source Demo 4', async ({page})=>{
   

    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox',{name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
  
})
})