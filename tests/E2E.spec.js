import { expect, test } from '@playwright/test'
import { pageManager } from '../PageObject/PageManagerFile'

test('Launch Pom application',async({page})=>{
   const pageManagerInstance = new pageManager(page)
    await pageManagerInstance.getLoginPageInstance().openApplication()
    await pageManagerInstance.getLoginPageInstance().LoginToApplication('standard_user', 'secret_sauce')
    await page.waitForTimeout(5000)
    
    await pageManagerInstance.getHomePageInstance().homePageApplication()
    
    await pageManagerInstance.getCartPageInstance().toCheckOutButton()

    await pageManagerInstance.getyourInfoPageInstance().fillYourInfo('Sayan','Kar','712233')
   
    await pageManagerInstance.getCheckoutPageInstance().checkoutFinishOrder()
    
    await pageManagerInstance.getConfirmationPageInstance().CheckoutFunction()

    await pageManagerInstance.getHomePageInstance().LogOutFromHomePage()
    
   await pageManagerInstance.getLoginPageInstance().closeApplication()
})