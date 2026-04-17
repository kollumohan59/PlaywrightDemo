import {test, expect,} from '@playwright/test'

/*
only
skip
slow
fixme
fail
*/

//tagging 
//sanity
//regression
//smoke

test("test1 @sanity", async()=>{
    test.slow();
    console.log("test1")
})

test("test2 @regression", async()=>{
    console.log("test2")
})

test("test3",{tag:"@sanity"}, async()=>{
     console.log("test3")
})

