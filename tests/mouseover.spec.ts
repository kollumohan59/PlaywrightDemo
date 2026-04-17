import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //mouse hover
  const m= page.getByRole('button', { name: 'Point Me' });
  await m.hover();
  await page.waitForTimeout(3000);
  const m1= page.getByRole('link', { name: 'Laptops' });
  await m1.hover();
  await page.waitForTimeout(3000);
});

test('test1', async ({ page }) => {
  await page.goto('https://www.myntra.com/?utm_source=dms_google&utm_medium=dms_searchbrand_cpc&utm_campaign=dms_google_searchbrand_cpc_Search_Brand_Myntra_Brand_India_BM_TROAS_SOK_New&gad_source=1&gad_campaignid=20443628324&gbraid=0AAAAADoxBh5WQuerJaKeNJJryuDzdUfGO&gclid=Cj0KCQjwqPLOBhCiARIsAKRMPZrAykH8u7UJPb6_RGgkLoBOgU5mQoFTjMUaSJbKXjSRibYXpufnvXQaAj73EALw_wcB');
  const t=page.locator(".desktop-main[href='/shop/men']");
  //const t= page.getByRole('link', { name: 'Hello, sign in Account & Lists' });
  await t.hover();
  await page.waitForTimeout(5000);
  
});

test('doudleclick', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const s=page.getByRole('button', { name: 'Copy Text' });
  await s.dblclick();
  await page.waitForTimeout(5000);
  //div[@id='draggable']
 
});

test('draganddrop', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const sorce=page.locator("//div[@id='draggable']");
  const target=page.locator("//div[@id='droppable']");
  sorce.dragTo(target);
  await page.waitForTimeout(5000);
  
});

test('rightclick', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
 const c= page.locator("img[src='https://static-assets-web.flixcart.com/apex-static/images/svgs/L1Nav/electronics.svg']")
 await c.click({button:"right"});
  await page.waitForTimeout(5000);
});


  