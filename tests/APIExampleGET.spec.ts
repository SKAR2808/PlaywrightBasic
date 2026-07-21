import {test , expect} from '@playwright/test'
//import { request } from 'node:http'
test('API Testing Example 1',async({request})=>{
  const Response =  await request.get('https://api.restful-api.dev/objects/')
console.log(await Response.json())
//console.log(await Response.text())
console.log(Response.status())
 expect(Response.status()).toBe(200)

})
test('API Testing Example 2',async({request})=>{
  const Response1 =   await request.get('https://api.restful-api.dev/objects/7')
  //console.log(await Response1.json())
  const ResponseBody = await Response1.json()
  console.log(ResponseBody)
  const ResponseName = ResponseBody.name
 console.log(ResponseName)
const year = ResponseBody.data.year
console.log(year)
expect(ResponseName).toBe('Apple MacBook Pro 16')
expect(year).toBe(2019)

})