import {test} from '../myFixture.js'
test('my First test',async({qaURL})=>{
    console.log('First Fixture')
    console.log(qaURL)

})
test('my Second Test',async({qaURL})=>{
    console.log(qaURL)
    console.log('Second Fixture')
})