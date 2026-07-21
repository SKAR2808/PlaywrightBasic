import {test , expect} from '@playwright/test'
test('Handle Frame 1',async({page})=>{
    await page.goto('https://jqueryui.com/tooltip/')
     const frame1 =  page.frameLocator('//iframe[@class="demo-frame"]')
await frame1.locator('#age').fill('Sayan')
})
test('Handle Frame 2',async({page})=>{
    await page.goto('https://jqueryui.com/tooltip/')
    const frame2 = await page.frame({url:'https://jqueryui.com/resources/demos/tooltip/default.html'})
    await frame2?.locator('#age').fill('Sayiuan')
})
// test.only('Handle frame 3', async({page})=>{
// await page.goto('https://ui.vision/demo/webtest/frames/');
// await page.pause();

// const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})!;
// const childframes=await frame3.childFrames();

// await childframes.at(0)!.locator('//*[@id="i6"]/div[3]/div').check();


// await page.close();
// });