import {test , expect } from '@playwright/test'
test('Login To Source Demo', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user');
    await page.getByRole('textbox',{name: 'Password'}).fill('secret_sauce');
    await page.getByRole('button',{name: 'Login'}).click();
    //await page.close();

})
test('Checking Login test Assertion', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

    const LoginL = page.getByRole('button',{name: 'Login'});
    await expect.soft(LoginL).toHaveText('Login');
    await LoginL.click();
})
test('Checking Login test Assertion 2', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');
    // This is page Lavel Asertion verifying the URL on a Page Lavel
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs'); 
})
test('Login To Source Demo Assertion 3', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

   const UsernameTextField =  page.getByRole('textbox',{name: 'Username'});
    const PasswordTextField = page.getByRole('textbox',{name: 'Password'});
    await expect(UsernameTextField).toBeVisible();
    await expect(PasswordTextField).toBeEnabled();
    await expect(UsernameTextField).toHaveCount(1);
    await expect(UsernameTextField).toHaveAttribute('placeholder','Username');
    await UsernameTextField.fill('Sayan');
    await PasswordTextField.fill('Password@01');
    await expect(UsernameTextField).not.toHaveValue('Sayan1');
    await expect(UsernameTextField).toHaveValue('Sayan');
    await expect(PasswordTextField).toHaveValue('Password@01');
   // await page.getByRole('button',{name: 'Login'}).click();
    //await page.close();

})