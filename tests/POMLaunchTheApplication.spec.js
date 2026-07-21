import { expect, test } from '@playwright/test'
import {loginPage} from '../PageObject/loginpage.js'
import {homePage} from '../PageObject/homepage.js'
import { cartPage } from '../PageObject/cartPage.js'
import { yourinfo } from '../PageObject/yourInfo.js'
import { checkout } from '../PageObject/checkout.js'
import { ConfirmationPage } from '../PageObject/confirmationPage.js'

test('Launch Pom application',async({page})=>{
    const loginPageUse = new loginPage(page)
    const homePageUse = new homePage(page)
    const cartPageUse = new cartPage(page)
    const yourinfoPageUse = new yourinfo(page)
    const finishMyOrder = new checkout(page)
    const ThankYouPageUse = new ConfirmationPage(page)
    await loginPageUse.openApplication()
    //await page.waitForTimeout(5000)
    await loginPageUse.LoginToApplication('standard_user', 'secret_sauce')
    await page.waitForTimeout(5000)
    await homePageUse.homePageApplication()
    
    await cartPageUse.toCheckOutButton()
    await yourinfoPageUse.fillYourInfo('Sayan','Kar','712233')
   
    await finishMyOrder.checkoutFinishOrder()
    
    await ThankYouPageUse.CheckoutFunction()
   // await cartPageUse.backToHomePage()
    //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await homePageUse.LogOutFromHomePage()
    
   await loginPageUse.closeApplication()
})