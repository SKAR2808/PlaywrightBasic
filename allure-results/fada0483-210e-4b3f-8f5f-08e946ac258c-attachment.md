# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POMLaunchTheApplication.spec.js >> Launch Pom application
- Location: tests\POMLaunchTheApplication.spec.js:4:5

# Error details

```
TypeError: this.goto is not a function
```

# Test source

```ts
  1  | export class loginPage{
  2  | constructor(page){
  3  |     this.page=page
  4  |     this.usernameTextField = page.locator('#user-name')
  5  |     this.passwordTextField = page.locator('#password')
  6  |     this.clickLoginButton = page.locator('#login-button')
  7  | }
  8  | async openApplication(){
> 9  |     await this.goto('https://www.saucedemo.com/')
     |                ^ TypeError: this.goto is not a function
  10 | }
  11 | 
  12 | async LoginToApplication(username , password){
  13 |     await this.usernameTextField.fill(username)
  14 |     await this.passwordTextField.fill(password)
  15 |     await this.clickLoginButton.click()
  16 | }
  17 | 
  18 | async closeApplication(){
  19 |     await this.page.close()
  20 | }
  21 | }
```