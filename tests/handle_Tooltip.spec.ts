import {test , expect } from '@playwright/test'
test('Handling Tooltip', async ({page})=>{
    await page.goto('https://jqueryui.com/tooltip/');
  const frame1= page.frameLocator('//iframe[@class="demo-frame"]')
  const TooltipValue1 = await frame1.locator('#age').getAttribute('title')
  console.log(TooltipValue1)


})