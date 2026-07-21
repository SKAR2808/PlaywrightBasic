import {test , expect } from '@playwright/test'
test('Handling Drag & Drop 1', async ({page})=>{
    await page.goto('https://jqueryui.com/droppable/')
    const frame3 =  page.frameLocator('//*[@id="content"]/iframe')
   await frame3.locator('#draggable').dragTo(frame3.locator('#droppable'))


})
test('Handling Drag & Drop 2', async ({page})=>{
    await page.goto('https://jqueryui.com/droppable/')
    const frame4 =  page.frameLocator('//*[@id="content"]/iframe')
    await frame4.locator('#draggable').hover()
    await page.mouse.down()
    await frame4.locator('#droppable').hover()
    await page.mouse.up()
  


})