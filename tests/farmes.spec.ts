import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');
  await page.locator('frame').first().contentFrame().getByRole('textbox').click();
  await page.locator('frame').first().contentFrame().getByRole('textbox').fill('mohan');
  await page.locator('frame').nth(1).contentFrame().getByRole('textbox').click();
  await page.locator('frame').nth(1).contentFrame().getByRole('textbox').fill('kollu');
  await page.locator('frame').nth(2).contentFrame().getByRole('textbox').click();
  await page.locator('frame').nth(2).contentFrame().getByRole('textbox').fill('cherry');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('radio', { name: 'I am a human' }).click();
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('checkbox', { name: 'Form Autofilling' }).click();
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().locator('.e2CuFe').click();
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByText('Yes').nth(1).click();
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().locator('div').filter({ hasText: /^Yes$/ }).first().press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
  await page.locator('frame').nth(2).contentFrame().getByText('Loading...').contentFrame().getByRole('option', { name: 'Yes' }).press('ArrowRight');
});