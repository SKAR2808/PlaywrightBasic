export class checkout{
    constructor(page){
        this.page =page
        this.finishOrder = page.locator('#finish')
    }
    async checkoutFinishOrder(){
        await this.finishOrder.click()
    }
}