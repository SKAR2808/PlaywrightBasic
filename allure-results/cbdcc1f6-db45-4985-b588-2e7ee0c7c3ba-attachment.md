# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POMLaunchTheApplication.spec.js >> Launch Pom application
- Location: tests\POMLaunchTheApplication.spec.js:7:5

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "1"
      - generic [ref=e16]: "Checkout: Your Information"
    - generic [ref=e19]:
      - generic [ref=e20]:
        - textbox "First Name" [ref=e22]: Sayan
        - textbox "Last Name" [active] [ref=e24]: Kar
        - textbox "Zip/Postal Code" [ref=e26]
      - generic [ref=e28]:
        - button "Go back Cancel" [ref=e29] [cursor=pointer]:
          - img "Go back" [ref=e30]
          - text: Cancel
        - button "Continue" [ref=e31] [cursor=pointer]
  - contentinfo [ref=e32]:
    - list [ref=e33]:
      - listitem [ref=e34]:
        - link "Twitter" [ref=e35] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e36]:
        - link "Facebook" [ref=e37] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e38]:
        - link "LinkedIn" [ref=e39] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e40]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | export class yourinfo{
  2  |     constructor(page){
  3  |         this.page=page
  4  |         this.FirstNameField = page.locator('#first-name')
  5  |         this.LastNameField = page.locator('#last-name')
  6  |         this.ZipCodeField = page.locator('#postal-code')
  7  |         this.continueButton = page.locator('#continue')
  8  |     }
  9  |     async fillYourInfo(firstname, lastname, zipcode){
  10 |         await this.FirstNameField.fill(firstname)
  11 |         await this.LastNameField.fill(lastname)
> 12 |         await this.ZipCodeField.fill(zipcode)
     |                                 ^ Error: locator.fill: value: expected string, got number
  13 |         await this.continueButton.click()
  14 |     }
  15 | }
```