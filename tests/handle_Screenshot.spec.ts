import {test , expect } from '@playwright/test'
test('Handling Screenshot', async ({page})=>{
    await page.goto('https://playwright.dev/docs/release-notes')
    //await page.screenshot({path: 'tests/images/screenshot.png'})// screenshot for once
    await page.screenshot({path:'tests/images/screenshot_'+ Date.now() +'.png'})
})
test('Handling Screenshot 2', async ({page})=>{
    await page.goto('https://playwright.dev/docs/release-notes')
    //await page.screenshot({path: 'tests/images/screenshot.png'})// screenshot for once
    await page.screenshot({path:'tests/images/screenshot_'+ Date.now() +'.png',fullPage: true})
})

test('Handling Screenshot Element', async ({page})=>{
    await page.goto('https://playwright.dev/docs/release-notes')
    //await page.screenshot({path: 'tests/images/screenshot.png'})// screenshot for once
    await page.locator('//*[@id="__docusaurus_skipToContent_fallback"]/div/div/main/div/div/div[1]/div/article/div[2]/header/h1').screenshot({path:'tests/images/screenshot_'+ Date.now() +'.png'})
})