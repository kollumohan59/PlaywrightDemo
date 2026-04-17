import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');
  await page.getByRole('link', { name: 'Open Seperate Multiple Windows' }).click();
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'click' }).click();
  const page2 = await page2Promise;
  await page.getByRole('link', { name: 'Open New Seperate Windows' }).click();
  const page3Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'click' }).click();
  const page3 = await page3Promise;
  await page.getByRole('link', { name: 'Open New Tabbed Windows' }).click();
  const page4Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'click' }).click();
  const page4 = await page4Promise;
});