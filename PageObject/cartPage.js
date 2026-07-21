export class cartPage{
    constructor(page){
        this.page = page
        this.checkoutButton = page.locator('#checkout')
        this.removeProduct = page.locator('#remove-sauce-labs-backpack')
        this.continueShopping = page.locator('#continue-shopping')
    }
    async toCheckOutButton(){
        await this.checkoutButton.click()
    }
    async backToHomePage(){
        await this.removeProduct.click()
        await this.continueShopping.click()
    }
}