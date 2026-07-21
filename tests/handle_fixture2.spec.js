import { test } from "../myFixture2.js";
test('Login-Logout',async({LoginLogoutSetup,page})=>{
    await page.locator('#add-to-cart-sauce-labs-backpack').click()
})