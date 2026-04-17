import {test, expect, Page} from '@playwright/test'


let page:Page;

test.beforeAll("browser", async({browser})=>{
      
      page=await browser.newPage();

   await page.goto("https://practicetestautomation.com/practice-test-login/");

})

test.beforeEach("login", async({})=>{
   await page.getByRole('textbox', { name: 'Username' }).fill("student");
   await page.getByRole('textbox', { name: 'Password' }).fill("Password123");
   await page.locator("//button[@id='submit']").click();

})

test.afterEach("logout", async({})=>{

   await page.locator("//a[normalize-space()='Log out']").click();
   
})

test.afterAll("browser", async({})=>{

   await page.close();

})


test.describe("group1", async()=>{

    test("print text", async({})=>{

   const t= page.getByText('Congratulations student. You successfully logged in!', { exact: true }).textContent();
   console.log(t);
})

   test("test visiable", async({})=>{

   await expect(page.getByText('Congratulations student. You successfully logged in!', { exact: true })).toBeVisible();
   
})

})

test.describe("group2", async()=>{

    test("test",async()=>{
        console.log("mohan");
    })

})

