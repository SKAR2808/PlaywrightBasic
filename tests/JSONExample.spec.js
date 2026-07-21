import {test,expect} from '@playwright/test'
import jsonData from '../tests/testdata3.json'
test('Read Json Data 1',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
      await page.locator('#user-name').fill(jsonData.UserName)
    await page.locator('#password').fill(jsonData.Password)
})