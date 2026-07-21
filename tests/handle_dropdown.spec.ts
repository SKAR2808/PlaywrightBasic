import {test , expect } from '@playwright/test'
test('Handling DropDown Field 1', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/dropdown')
    
    await page.locator('#dropdown').selectOption('Option 1')
    await page.getByRole('combobox').first().selectOption('Option 2')
  

    //await page.getByLabel('Simple dropdown').selectOption('Option 1')
    //await page.getByRole('combobox',{name: 'Select country'}).selectOption('India')
})
test('Handling Dropdown Field 2', async ({page})=>{
    await page.goto('https://www.salesforce.com/products/free-trial/developer/')
    await page.getByLabel('First name').fill('Sayan')
    await page.getByLabel('Last name').fill('Kar')
    await page.getByLabel('Job title').fill('Engineer')
    await page.getByLabel('Company').fill('Capgemini')
    await page.getByLabel('Work email').fill('sayan.kar@capgemini.com')
    await page.getByLabel('Country/region').selectOption('Haiti')
    await page.locator('.checkbox--faux').check()
    await page.getByLabel('Sign me up').click()
  
})
test('Handling Dropdown Field 3', async ({page})=>{
    await page.goto('https://www.salesforce.com/products/free-trial/developer/')
    await page.getByLabel('Country/region').selectOption('Haiti')
    await page.locator('select[name="country"]').selectOption('Japan')// CSS Selector
    await page.locator('select[name="country"]').selectOption({index:6})
    await page.locator('select[name="country"]').selectOption({value:'AX'})
})
test('Handling Dropdown Field 4', async ({page})=>{
    await page.goto('https://www.salesforce.com/products/free-trial/developer/')
    await page.waitForTimeout(10000)
//    const vul = await page.locator('select[name="country"]').getByRole('option').allTextContents()
   
//    for(const value of vul){
// console.log(value)
//   await expect(vul).toContain('Japan')
//    await expect(vul.length).toBe(245)
//    }
   const vul = await page.locator('select[name="country"]').getByRole('option')
    //await expect(vul).toBe(245)
   for(const value of await vul.allTextContents()){
console.log(value)
   }
   
})
test('Handling Dropdown Field 5', async ({page})=>{
    await page.goto('https://getbootstrap.com/docs/5.3/components/dropdowns/')
    //await page.getByRole('button',{name: 'Dropdown button'}).first().click()
await page.locator('//button[@class="btn btn-secondary dropdown-toggle"]').first().click()
await page.locator('//a[text()="Action"]').first().click()


})