import {test , expect } from '@playwright/test'
test('Handling Checkbox Field 1', async ({page})=>{
await page.goto('https://practice.expandtesting.com/checkboxes')
await page.locator('#checkbox1').first().check()
await page.locator('#checkbox1').first().uncheck()
await page.uncheck('#checkbox1')


//await page.fill('#Username','Sayan')


await page.getByLabel('Checkbox 2').uncheck()
await page.getByRole('checkbox',{name:"Checkbox 2"}).check()
await expect(page.getByRole('checkbox',{name:"Checkbox 2"})).toBeChecked()
})
test('Handling Checkbox Field 2', async ({page})=>{
await page.goto('https://practice.expandtesting.com/checkboxes')

const checkboxes = await page.getByRole('checkbox')
for(const checkbox of await checkboxes.all()){
    await checkbox.check()
    await expect(checkbox).toBeChecked()

}
 
})