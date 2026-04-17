import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('html').click();
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('mohan');
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('kollu@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('98765421');
  await page.getByRole('textbox', { name: 'Address:' }).fill('jami');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Sunday' }).check();
  await page.getByRole('checkbox', { name: 'Monday' }).check();
  await page.getByLabel('Country:').selectOption('canada');
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Colors:').selectOption('green');
  await page.locator('#datepicker').click();
  await page.getByRole('link', { name: '10' }).click();
  await page.locator('#txtDate').click();
  await page.getByRole('link', { name: '22' }).click();
  await page.getByText('Date Picker 3: (Select a Date').click();
  await page.getByPlaceholder('Start Date').fill('2026-04-24');
  await page.getByPlaceholder('End Date').fill('2026-04-22');
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
});