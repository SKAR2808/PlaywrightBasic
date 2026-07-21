import {test,expect} from '@playwright/test'
test('Post Request',async({request})=>{
    const response = await request.post('https://api.restful-api.dev/objects',{
        headers:{"Content-Type":"application/json"},
        data:{
             "name": "Sayan's Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
        },
        
    })
    const ResponseBody = await response.json();
    console.log(ResponseBody)
    const fieldName = 'CPU model'
    const model =ResponseBody.data[fieldName]
    console.log(model)
    expect(model).toBe('Intel Core i9')


})