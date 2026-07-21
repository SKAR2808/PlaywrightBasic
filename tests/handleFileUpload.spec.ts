import {test , expect } from '@playwright/test'
test('Handling FileUpload', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload')
    await page.locator('#file-upload').setInputFiles('tests/gb.png')
    await page.locator('#file-submit').click()

})

test('Handling File Upload Remove File', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload')
    await page.locator('#file-upload').setInputFiles('tests/gb.png')
    await page.locator('#file-upload').setInputFiles([])// this is the empty array []
   

})


test('Handling File Upload Multiple File', async ({page})=>{
    await page.goto('https://www.file.io/')
    await page.locator('//label[@for="select-files-input"]').setInputFiles(['tests/gb.png','tests/image9.png'])
   

})