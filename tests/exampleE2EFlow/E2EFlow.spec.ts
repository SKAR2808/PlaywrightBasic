import {test, expect} from '@playwright/test'
test('Scenario E2E',async({page})=>{
    await page.goto('/')
    await page.getByRole('textbox',{name: 'Username'}).fill('standard_user')
    await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce')
    await page.getByRole('button',{name:'Login'}).click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')
    await page.locator('#add-to-cart-sauce-labs-backpack').click()
    await page.locator('#add-to-cart-sauce-labs-bike-light').click()
    await page.locator('//a[@class="shopping_cart_link"]').click()
    await page.locator('//button[@class="btn btn_action btn_medium checkout_button "]').click()
    await page.locator('#first-name').fill('Sayan')
    await page.locator('#last-name').fill('kar')
    await page.locator('#postal-code').fill('712233')
    await page.locator('#continue').click()
    await page.locator('#finish').click()
    await page.locator('#back-to-products').click()
    await page.locator('#react-burger-menu-btn').click()
    await page.locator('#logout_sidebar_link').click()

})

test('Scenario 1 Login the page',async({page})=>{
    await page.goto('/')
    // Enter Cradential and click on Login button
    await page.getByRole('textbox',{name: 'Username'}).fill(/*process.env.username1||*/'standard_user')
    await page.getByRole('textbox',{name:'Password'}).fill(/*process.env.password1||*/'secret_sauce')
    await page.getByRole('button',{name:'Login'}).click()

})