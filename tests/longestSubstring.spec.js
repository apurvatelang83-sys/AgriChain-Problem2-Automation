const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const ResultPage = require('../pages/ResultPage');

test('Verify longest substring and Back to Home using POM', async ({ page }) => {

  const home = new HomePage(page);
  const result = new ResultPage(page);

  await page.goto('https://agrichain.com');

  await home.enterString('abcabcbb');
  await home.clickSubmit();

  await page.waitForURL('https://agrichain.com/qa/result');
  await expect(page).toHaveURL('https://agrichain.com/qa/result');

  const substring = await result.getSubstring();
  const length = await result.getLength();

  expect(substring).toBe('abc');
  expect(length).toBe('3');

  await result.clickBack();
  await expect(page).toHaveURL('https://agrichain.com');

  console.log('Test passed');
});
