import {test , expect } from '@playwright/test'
test('Identifying its element using form Element place holder', async ({page})=>{
 
await page.goto('https://www.bing.com/');
await page.getByAltText('© NDTV Sports').first().click();
})

test('Identifying its element using CSS Selector',{tag: '@smoke'}, async ({page})=>{
 
await page.goto('https://www.dentsplysirona.com/en-in/explore');
await page.locator('css=img:visible').first().click();

})


test('Identifying its element using Xpath',{tag:['@smoke','@critical']}, async ({page})=>{
 test.slow();
await page.goto('https://www.saucedemo.com/');
//await page.locator('css=img:visible').first().click();
await page.locator('xpath=//input[@placeholder="Username"]').fill('Sayan'); 

})

test.describe('Describe functionality or Group test', ()=>{
   test.skip('Identifying its element using form Element place holder', async ({page})=>{
 
await page.goto('https://www.bing.com/');
await page.getByAltText('© NDTV Sports').first().click();
})

test('Identifying its element using CSS Selector', async ({page})=>{
 
await page.goto('https://www.dentsplysirona.com/en-in/explore');
await page.locator('css=img:visible').first().click();

})


test('Identifying its element using Xpath', async ({page})=>{
 test.slow();
await page.goto('https://www.saucedemo.com/');
//await page.locator('css=img:visible').first().click();
await page.locator('xpath=//input[@placeholder="Username"]').fill('Sayan'); 

}) 
})