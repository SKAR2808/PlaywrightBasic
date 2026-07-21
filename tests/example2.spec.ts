import {test , expect } from '@playwright/test'
test('Login To Source Demo', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

     await page.locator('[data-test="username"]').fill('');
    //  await page.locator('[data-test="password"]').fill('secret_sauce');
    //  await page.locator('[data-test="login-button"]').click();
    //  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    //  await expect(page.locator('.title')).toHaveText('Products');
     await expect(page).toHaveScreenshot({maxDiffPixels:300})

})