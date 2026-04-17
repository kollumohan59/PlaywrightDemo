import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/datepicker/#Simple%20Date%20Picker');
  await page.locator('iframe').nth(2).contentFrame().locator('#datepicker').click();
  await page.locator('iframe').nth(2).contentFrame().getByRole('link', { name: '17' }).click();
});

test('tes2', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/datepicker/#Simple%20Date%20Picker');
  await page.getByRole('tab', { name: 'DropDown DatePicker' }).click();
  await page.locator('iframe').nth(3).contentFrame().locator('#datepicker').click();
  await page.locator('iframe').nth(3).contentFrame().getByRole('combobox').nth(1).selectOption('2027');
  await page.locator('iframe').nth(3).contentFrame().getByRole('combobox').first().selectOption('4');
  await page.locator('iframe').nth(3).contentFrame().getByRole('link', { name: '14' }).click();
});

test('test3', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/datepicker/#Simple%20Date%20Picker');
  await page.getByRole('tab', { name: 'Icon Trigger' }).click();
  await page.locator('iframe').nth(4).contentFrame().getByRole('img', { name: 'Select date' }).click();
  await page.locator('iframe').nth(4).contentFrame().getByTitle('Next').click();
  await page.locator('iframe').nth(4).contentFrame().getByRole('link', { name: '22' }).click();
});

