export class homePage{
    constructor(page){
        this.page = page
        this.addTocartField = page.locator('#add-to-cart-sauce-labs-backpack')
        this.cartLogo  = page.locator('#shopping_cart_container')
        this.sideMenuIcon  = page.locator('#react-burger-menu-btn')
        this.logOut = page.locator('#logout_sidebar_link')
    }
    async homePageApplication(){
       await this.addTocartField.click()
       await this.cartLogo.click()
    }
    async LogOutFromHomePage(){
       await this.sideMenuIcon.click()
        await this.logOut.click()
    }
}