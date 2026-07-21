import {test , expect } from '@playwright/test'
test('Handling DatePicker', async ({page})=>{
    await page.goto('https://jqueryui.com/datepicker/')
    const freme5 =  page.frameLocator('//iframe[@class="demo-frame"]')
    await freme5.locator('#datepicker').click()
    await freme5.locator('//*[@id="ui-datepicker-div"]/div/a[2]/span').click()
    await freme5.getByText('28').click()
   // await freme5.locator('#datepicker').clear()
})
test('Handling DatePicker 2', async ({page})=>{
    await page.goto('https://jqueryui.com/datepicker/')
    const freme5 =  page.frameLocator('//iframe[@class="demo-frame"]')
    await freme5.locator('#datepicker').click()
    await freme5.locator('//td[@class=" ui-datepicker-week-end ui-datepicker-days-cell-over  ui-datepicker-today"]//following::td[@class=" "]').nth(3).click()
})