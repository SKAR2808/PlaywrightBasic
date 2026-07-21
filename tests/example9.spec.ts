import {test , expect } from '@playwright/test'
test('Auto waiting one', async ({page})=>{
   test.setTimeout(30000);
    await page.goto('http://uitestingplayground.com/ajax');

    await page.locator('#ajaxButton').click();
    await page.waitForTimeout(18000);
    await page.locator('.bg-success').click();
    //await page.close();

})
test('Auto waiting 2', async ({page})=>{
 test.setTimeout(30000);
    await page.goto('http://uitestingplayground.com/ajax');

    await page.locator('#ajaxButton').click();
    await page.waitForSelector('.bg-success');

    await page.locator('.bg-success').click();
 

})

test('Auto waiting 3', async ({page})=>{
 test.setTimeout(30000);
    await page.goto('http://uitestingplayground.com/ajax');

    await page.locator('#ajaxButton').click();
   // await page.waitForSelector('.bg-success');

    //const vari = await page.locator('.bg-success').textContent();
    const vari1 = await page.locator('.bg-success').allTextContents();
    //console.log(vari);
    console.log(vari1);

})

test('Auto waiting 4 ', async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

     await page.locator('[data-test="username"]').fill('standard_user');
     await page.locator('[data-test="password"]').fill('secret_sauce');
     await page.locator('[data-test="login-button"]').click();
     await page.waitForURL('https://www.saucedemo.com/inventory.html');

})


test('Auto waiting 5', async ({page})=>{
 test.setTimeout(30000);
 test.slow();
    await page.goto('http://uitestingplayground.com/ajax');

    await page.locator('#ajaxButton').click();
   // await page.waitForSelector('.bg-success');

    //const vari = await page.locator('.bg-success').textContent();
    await page.locator('.bg-success').waitFor({state:"visible"});
    await page.locator('.bg-success').click({timeout:20000});
    //console.log(vari);
   await expect(page.locator('.bg-success')).toHaveText('Data loaded with AJAX get request.',{timeout:20000}); 

})