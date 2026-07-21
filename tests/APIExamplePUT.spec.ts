import {test,expect} from '@playwright/test'

test('Put Request',async({request})=>{
    const response = await request.put('https://api.restful-api.dev/objects/ff8081819f7e10ae019f7e998d4200d6',{
        headers:{"Content-Type":"application/json"},
        data:{
             "name": "Sayan's Apple MacBook Pro 17",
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
   console.log(ResponseBody.updatedAt)
})
test('Patch Request',async({request})=>{
    const response = await request.patch('https://api.restful-api.dev/objects/ff8081819f7e10ae019f7e998d4200d6',{
        headers:{"Content-Type":"application/json"},
        data:{
             "name": "Sayan's Apple MacBook Pro 17 Reju",
        },
        
    })
    const ResponseBody = await response.json();
    console.log(ResponseBody)
   console.log(ResponseBody.updatedAt)


})

test('Delete Request',async({request})=>{
    const DeleteResponse = await request.delete('https://api.restful-api.dev/objects/ff8081819f7e10ae019f7e998d4200d6')
    const ResponseBody = await DeleteResponse.json()
    console.log(ResponseBody.message)
})