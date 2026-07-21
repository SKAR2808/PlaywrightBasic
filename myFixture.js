import { test as base} from '@playwright/test'
export const test = base.extend({
    qaURL: async({},use)=>{
        // as we are not using page hence we are making async as blank
        const qaURL = 'www.bing.com'
        console.log('before fixture')
        await use(qaURL)
        console.log('after fixture')
    }
})