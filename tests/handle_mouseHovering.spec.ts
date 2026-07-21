import {test , expect } from '@playwright/test'
test('Hover over using Mouse 1', async ({page})=>{
    await page.goto('https://www.w3schools.com/TAgs/tryit.asp?filename=tryhtml5_ev_ondblclick')
    const varu =  page.frameLocator('#iframeResult')
  //  await varu.locator('//button[text()="Double-click me"]').dblclick()
   // await expect(page.locator(' //p[text()="A function is triggered when the button is double-clicked. The function outputs some text in a p element with id="demo"."]')).toHaveText('A function is triggered when the button is double-clicked. The function outputs some text in a p element with id="demo".')
  // await varu.locator('//button[text()="Double-click me"]').dblclick({'button':"right"})
   // await expect(varu.locator(' //p[text()="A function is triggered when the button is double-clicked. The function outputs some text in a p element with id="demo"."]')).toHaveText('A function is triggered when the button is double-clicked. The function outputs some text in a p element with id="demo".')
     // await varu.locator('//button[text()="Double-click me"]').click({'position':{x:0,y:0}})
await varu.locator('//button[text()="Double-click me"]').click({force:true})
}) 
test('Hover over using Mouse 2', async ({page})=>{
    await page.goto('https://www.emirates.com/in/english/book/?utm_source=')
    await page.locator('//*[text()="About booking online"]').first().hover()
})

test('Hover over using Mouse 3', async ({page})=>{
    await page.goto('https://www.saucedemo.com')
    //await page.locator('#user-name').pressSequentially('Sayan',{delay:400})
    await page.locator('#user-name').press('$')
})