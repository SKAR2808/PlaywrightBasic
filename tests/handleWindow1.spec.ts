import {test , expect , chromium} from '@playwright/test'
test('Handle windows 1', async({})=>{
    const browser = await chromium.launch()// this is our chrome browser
    const context = await browser.newContext()//profile that we are creating on the browser
    const page = await context.newPage()// tab which you are opening on the context profile
    await page.goto('https://demoqa.com/books')
    //await page.pause()
    await page.close()
    await context.close()
    await browser.close()
})
test('Handle windows 2', async({})=>{
    const browser = await chromium.launch()// this is our chrome browser
    const context = await browser.newContext()//profile that we are creating on the browser
    const page = await context.newPage()// tab which you are opening on the context profile
    const page2 = await context.newPage()
    await page.goto('https://demoqa.com/books')
    await page2.goto('https://www.bing.com/')
   // await page.pause()
     //await page2.pause()
    await page.close()
    await page2.close()
    await context.close()
    await browser.close()    
})


test('Handle windows 3', async({})=>{
    const browser = await chromium.launch()// this is our chrome browser
    const context = await browser.newContext()//profile that we are creating on the browser
    const page = await context.newPage()// tab which you are opening on the context profile
    //const page2 = await context.newPage()
    await page.goto('https://homeloans.hdfc.bank.in/?src=hp&icid=website_organic_nav_login-hdfclimited:link:hdfclimited')
    //await page.pause()
    const pagePromise = context.waitForEvent('page')
    await page.getByText('Blogs').first().click()
    const newPage = await pagePromise
    await newPage.locator('#close-disclaimer').click()
    await newPage.close()
    await page.close()
    await context.close()
    await browser.close()    
}) 