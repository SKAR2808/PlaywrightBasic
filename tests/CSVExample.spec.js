import {test,expect} from '@playwright/test'
import fs from 'fs'
import { parse } from 'csv-parse/sync'
const data1 = parse(fs.readFileSync("tests/testdata2.csv"),{
    columns: true,
    skip_empty_lines: true
})
test('CSV Data Test',({page})=> {
    console.log(data1)
})
for(const record of data1){
test('CSV Example 2:'+ record.Username, async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill(record.Username)
    await page.locator('#password').fill(record.Password)
    await page.waitForTimeout(2000)
    //await page.locator('#login-button').click()
})
}

data1.forEach(record1 =>{
    test(`CSV Example 3: ${record1.Username}`, async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill(record1.Username)
    await page.locator('#password').fill(record1.Password)
    await page.waitForTimeout(2000)
    //await page.locator('#login-button').click()
})
})
