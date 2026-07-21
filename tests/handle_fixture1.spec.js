import {test} from '../myFixture1.js'
test('Open Application', async({LoginLogoutSetup,page})=>{
    console.log('kkr')
await page.locator('#sb_form_q').fill('Dhoni')

})