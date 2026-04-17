import { test, expect } from '@playwright/test';

test('Find cheapest flight', async ({ page }) => {

  // 1. Open MakeMyTrip
  await page.goto('https://www.makemytrip.com');

  await page.waitForTimeout(5000);

  // Close login popup if appears
  await page.locator('body').click();

  await page.waitForTimeout(5000);

  // 2. Select FROM city (Bangalore)
  await page.click('//label[@for="fromCity"]');
  await page.fill('//input[@placeholder="From"]', 'Bangalore');
  await page.waitForSelector('//p[contains(text(),"Bangalore")]');
  await page.click('//p[contains(text(),"Bangalore")]');

  await page.waitForTimeout(5000);

  // 3. Select TO city (Kolkata)
  await page.click('//label[@for="toCity"]');
  await page.fill('//input[@placeholder="To"]', 'Kolkata');
  await page.waitForSelector('//p[contains(text(),"Kolkata")]');
  await page.click('//p[contains(text(),"Kolkata")]');
  await page.waitForTimeout(5000);

  // 4. Select date (next Thursday + 1 day)
  await page.click('//label[@for="departure"]');

  // Example: Select a specific date (adjust dynamically if needed)
  await page.click('//div[@aria-label[contains(.,"Fri")]]');

  // 5. Click Search
  await page.click('//a[text()="Search"]');

  await page.waitForTimeout(5000);

  // Wait for results
  await page.waitForLoadState('networkidle');

  // 6. Get flight prices
  const prices = await page.locator('//div[@class="priceSection "]//span').allTextContents();

  // Convert to numbers
  const priceNumbers = prices.map(p => Number(p.replace(/[^0-9]/g, '')));

  // Find minimum price
  const minPrice = Math.min(...priceNumbers);

  console.log('Minimum Price:', minPrice);

  // 7. Find flight with minimum price
  const flights = await page.locator('//div[contains(@class,"listingCard")]');

  const count = await flights.count();

  for (let i = 0; i < count; i++) {
    const priceText = await flights.nth(i).locator('.priceSection span').innerText();
    const price = Number(priceText.replace(/[^0-9]/g, ''));

    if (price === minPrice) {
      const flightDetails = await flights.nth(i).innerText();
      console.log('Cheapest Flight Details:\n', flightDetails);
      break;
    }
  }

});