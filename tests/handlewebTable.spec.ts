import {test , expect } from '@playwright/test'
test('Handling Table', async ({page})=>{
    await page.goto('https://www.w3schools.com/html/html_tables.asp')
    const tableRow =  page.locator('#customers').getByRole('row')
    const tableData = await tableRow.nth(1).locator('//td[3]').textContent()
    console.log(tableData)
    const tableData1 = await tableRow.nth(1).locator('//td[2]').innerText()
    console.log(tableData1)
    const tableData2 = await tableRow.nth(1).locator('//td').first().innerText()
    console.log(tableData2)

})

test('Handling Table 2', async ({page})=>{
    await page.goto('https://www.w3schools.com/html/html_tables.asp')
    const tableRow =  page.locator('#customers').getByRole('row')
    for(let i=1; i<await tableRow.count();i++){
    //const alldata = await tableRow.nth(i).locator('td').nth(2).innerText()
    const alldata = await tableRow.nth(i).locator('//td[3]').innerText()
    console.log(alldata)
    }


})