import {test , expect } from '@playwright/test'
test('Testhook 1', async({page})=>{
    console.log("My Test")
})
test('Testhook 2', async({page})=>{
    console.log("My Test")
})
test.beforeEach(async({page})=>{
    console.log("Before Each")
})
test.afterEach(async({page})=>{
    console.log("After Each")
})
test.beforeAll(async({})=>{
    console.log("Before All")
})
test.afterAll(async({})=>{
    console.log("After All")
})