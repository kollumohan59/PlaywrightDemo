import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator('#singleFileInput').click();
  //signalfile upload
  //await page.locator('#singleFileInput').setInputFiles("C:\\Users\\DELL\\OneDrive\\Desktop\\Mohan_Test_Engineer_Resume1.docx");
 //mutiplw file
  await page.setInputFiles('#multipleFilesInput', ["C:\\Users\\DELL\\OneDrive\\Desktop\\Mohan_Test_Engineer_Resume1.docx", "C:\\Users\\DELL\\OneDrive\\Desktop\\KOLLU MOHAN (2).docx"]);

});