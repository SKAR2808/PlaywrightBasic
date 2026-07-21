# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example2.spec.ts >> Login To Source Demo
- Location: tests\example2.spec.ts:2:5

# Error details

```
Error: `maxDiffPixelRatio` option value must be between 0 and 1
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [active] [ref=e11]: standard_user
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import {test , expect } from '@playwright/test'
  2  | test('Login To Source Demo', async ({page})=>{
  3  |     await page.goto('https://www.saucedemo.com/');
  4  | 
  5  |      await page.locator('[data-test="username"]').fill('standard_user');
  6  |     //  await page.locator('[data-test="password"]').fill('secret_sauce');
  7  |     //  await page.locator('[data-test="login-button"]').click();
  8  |     //  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  9  |     //  await expect(page.locator('.title')).toHaveText('Products');
> 10 |      await expect(page).toHaveScreenshot({maxDiffPixelRatio: 200})
     |                         ^ Error: `maxDiffPixelRatio` option value must be between 0 and 1
  11 | 
  12 | })
```