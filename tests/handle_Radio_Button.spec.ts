import {test , expect } from '@playwright/test'
test('Handling  Radio button 1', async ({page})=>{
await page.goto('https://practice.expandtesting.com/radio-buttons')
await page.locator('#red').check();
await page.getByRole('radio',{name:"Yellow"}).check()
await page.getByLabel('Black').check()
await expect(page.locator('#red')).not.toBeChecked()
await expect(page.getByLabel('Black')).toBeChecked()
await expect(await page.getByLabel('Black').isChecked()).toBeTruthy()
})

