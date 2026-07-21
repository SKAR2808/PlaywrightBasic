import {test,expect} from '@playwright/test'
import jsonData from '../tests/testdata4.json'


for(const record of jsonData){
test('Read Json Data 1'+record.UserName,async({page})=>{
    await page.goto('https://www.saucedemo.com/')
      await page.locator('#user-name').fill(record.UserName)
    await page.locator('#password').fill(record.Password)
})
}

jsonData.forEach(record1=>{
  test(`Read Json Data 1: ${record1.UserName}`,async({page})=>{
    await page.goto('https://www.saucedemo.com/')
      await page.locator('#user-name').fill(record1.UserName)
    await page.locator('#password').fill(record1.Password)
})  
})