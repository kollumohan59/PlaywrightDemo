import {test, expect} from '@playwright/test';

test("screenshot" , async({page})=>{
    
   await  page.goto("https://testautomationpractice.blogspot.com/")

   
   //half screenshot
   await page.screenshot({path:'screenshot/homepage.png'})

   //full screenshot
   await page.screenshot({path:'screenshot/homepage1.png', fullPage:true});

   //partic element sccreenshot
   const ele=page.getByRole('heading', { name: 'Automation Testing Practice' });
   await ele.screenshot({path:'screenshot/element.png'});

   //with date and time
   const t=Date.now();
    await page.screenshot({path:'screenshot/'+'homepage2'+ t +'.png'});

    
})
