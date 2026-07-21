export class loginPage{
constructor(page){
    this.page=page
    this.usernameTextField = page.locator('#user-name')
    this.passwordTextField = page.locator('#password')
    this.clickLoginButton = page.locator('#login-button')
}
async openApplication(){
    await this.page.goto('https://www.saucedemo.com/')
}

async LoginToApplication(username , password){
    await this.usernameTextField.fill(username)
    await this.passwordTextField.fill(password)
    await this.clickLoginButton.click()
}

async closeApplication(){
    await this.page.close()
}
}