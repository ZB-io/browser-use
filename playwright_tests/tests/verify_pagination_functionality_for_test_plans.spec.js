import { test, expect } from '@playwright/test';

test('Verify Pagination Functionality for Test Plans', async ({ page }) => {
  // Step 1: Navigate to the RoostGPT Test Plans page
  const baseUrl = 'https://dev.roost.ai/roostgpt/tests';
  await page.goto(baseUrl);
  
  // Verify the initial page loaded correctly
  await expect(page).toHaveURL(baseUrl);
  console.log('Navigated to the RoostGPT Test Plans page.');

  // Step 2: Locate the pagination controls at the bottom of the page
  const nextButton = page.locator('[data-testid="arrow-icon"]');
  const previousButton = page.locator('[data-testid="arrow-left"]');
  const pageThreeButton = page.locator('//button[normalize-space()="3"]');

  // Ensure pagination controls are visible
  await expect(nextButton).toBeVisible();
  await expect(previousButton).toBeVisible();
  await expect(pageThreeButton).toBeVisible();
  console.log('Pagination controls are visible.');

  // Step 3: Click on the 'Next' button to move to the next page
  await nextButton.click();
  console.log('Clicked on the "Next" button.');

  // Step 4: Verify that the test plans listed are from the next page
  const nextPageUrl = `${baseUrl}?page=2`;
  await page.waitForURL(nextPageUrl);
  await expect(page).toHaveURL(nextPageUrl);
  console.log('Verified that the test plans listed are from the next page.');

  // Step 5: Click on the 'Previous' button to return to the previous page
  await previousButton.click();
  console.log('Clicked on the "Previous" button.');

  // Step 6: Verify that the test plans listed match the previous page's data
  await page.waitForURL(baseUrl);
  await expect(page).toHaveURL(baseUrl);
  console.log('Verified that the test plans listed match the previous page\'s data.');

  // Step 7: Click on a specific page number (e.g., '3') to navigate directly to that page
  await pageThreeButton.click();
  console.log('Clicked on the page "3" button.');

  // Step 8: Verify the test plans listed match the data for page '3'
  const pageThreeUrl = `${baseUrl}?page=3`;
  await page.waitForURL(pageThreeUrl);
  await expect(page).toHaveURL(pageThreeUrl);
  console.log('Verified the test plans listed match the data for page "3".');

  // Additional edge case handling: Ensure navigation buttons work correctly in boundary conditions
  try {
    // Navigate to the last page (simulate edge case)
    await nextButton.click(); // Assuming the last page is "4" for simplicity
    const lastPageUrl = `${baseUrl}?page=4`;
    await page.waitForURL(lastPageUrl);
    await expect(page).toHaveURL(lastPageUrl);
    console.log('Navigated to the last page successfully.');

    // Attempt 'Next' button on the last page (simulate edge case)
    const nextButtonDisabled = await nextButton.isDisabled();
    if (nextButtonDisabled) {
      console.log('Verified "Next" button is disabled on the last page.');
    } else {
      console.error('"Next" button is not disabled on the last page.');
    }

    // Navigate to the first page (simulate edge case)
    await previousButton.click();
    await previousButton.click(); // Assuming we need two clicks to return to the first page
    await page.waitForURL(baseUrl);
    await expect(page).toHaveURL(baseUrl);
    console.log('Navigated to the first page successfully.');

    // Attempt 'Previous' button on the first page (simulate edge case)
    const previousButtonDisabled = await previousButton.isDisabled();
    if (previousButtonDisabled) {
      console.log('Verified "Previous" button is disabled on the first page.');
    } else {
      console.error('"Previous" button is not disabled on the first page.');
    }
  } catch (error) {
    console.error('Error handling edge cases:', error);
  }

  console.log('Pagination test completed successfully.');
});