export class ConfirmationPage{
    constructor(page){
        this.page =page
        this.BackHome = page.locator('#back-to-products')
        this.ChcekOutConfirmationMessage = page.locator('#checkout_complete_container')
    }
    async CheckoutFunction(){
        await this.ChcekOutConfirmationMessage.waitFor()
        await this.BackHome.click()
    }

}