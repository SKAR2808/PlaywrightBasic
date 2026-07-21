import { loginPage } from "./loginpage";
import { homePage } from "./homepage";
import { cartPage } from "./cartPage";
import { yourinfo } from "./yourInfo";
import { checkout } from "./checkout";
import { ConfirmationPage } from "./confirmationPage";
export class pageManager{
    constructor(page){
        this.page = page
        this.loginPageInstance = new loginPage(page)
        this.homePageInstance = new homePage(page)
        this.cartPageInstance = new cartPage(page)
        this.yourinfoPageInstance = new yourinfo(page)
        this.checkoutPageInstance = new checkout(page)
        this.confirmationPageInstance = new ConfirmationPage(page)

    }
    getLoginPageInstance(){
        return this.loginPageInstance
    }
    getHomePageInstance(){
        return this.homePageInstance
    }
    getCartPageInstance(){
        return this.cartPageInstance
    }
    getyourInfoPageInstance(){
        return this.yourinfoPageInstance
    }
    getCheckoutPageInstance(){
        return this.checkoutPageInstance
    }
    getConfirmationPageInstance(){
        return this.confirmationPageInstance
    }
}