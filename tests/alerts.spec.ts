import { test, expect } from '@playwright/test';

test('alerts', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/alert-and-popup/');

  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();   // Click OK
});
await page.locator("button[name='alertbox']").click();
  
});

test('confirm', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/alert-and-popup/');
  page.on('dialog', async dialog => {
    await dialog.accept();
});
await page.locator("button[name='confirmalertbox']").click();
await expect(page.locator("//p[@id='demo']")).toContainText("You clicked on OK!");
  
});