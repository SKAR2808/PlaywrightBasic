import {test , expect } from '@playwright/test'
test('Handling Alart', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    //dialog handler
    page.on('dialog',async dialog =>{
        console.log(dialog.message())
        console.log(dialog.type())
        expect(dialog.message()).toBe('I am a JS Alert')
        expect(dialog.type()).toBe('alert')
        await dialog.accept()
    } ) 
    await page.locator('//button[text()="Click for JS Alert"]').click()
})

test('Handling Alart 2', async ({page}, testinfo)=>{
    if(testinfo.project.name==='sayan12527'){
        //then use this locators for the project
    }
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    //dialog handler Registration

    page.on('dialog',async dialog1 =>{
        console.log(dialog1.message())
        console.log(dialog1.type())
        expect(dialog1.message()).toBe('I am a JS Confirm')
        expect(dialog1.type()).toBe('confirm')
        await dialog1.dismiss()

    })


    await page.locator('//button[text()="Click for JS Confirm"]').click()
})

test('Handling Alart 3', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    //dialog handler Registration
    page.on('dialog',async dialog2=>{
        console.log(dialog2.message())
        console.log(dialog2.type())
        expect(dialog2.message()).toBe('I am a JS prompt')
        expect(dialog2.type()).toBe('prompt')
        //await dialog2.accept('Sayan')
        await dialog2.dismiss()
    })


    await page.locator('//button[text()="Click for JS Prompt"]').click()
    const value = await page.locator('#result').innerText()
    console.log(value)
    expect(value).toBe('You entered: null')
})