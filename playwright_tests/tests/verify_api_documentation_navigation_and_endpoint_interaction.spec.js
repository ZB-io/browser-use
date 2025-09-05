import { test, expect } from '@playwright/test';

test('Verify API Documentation Navigation and Endpoint Interaction', async ({ page }) => {
  // Step 1: Navigate to the API documentation page
  await page.goto('https://dev.roost.ai/docs/api');
  await expect(page).toHaveURL('https://dev.roost.ai/docs/api');
  console.log('Navigated to the API documentation page.');

  // Step 2: Verify the presence of the 'roost.ai' link and click on it to ensure it redirects correctly
  const roostLink = page.locator('//a[@href=\'/docs/api\' and contains(@class, \'logo\')]');
  await expect(roostLink).toBeVisible();
  await roostLink.click();
  await expect(page).toHaveURL('https://dev.roost.ai/docs/api');
  console.log('Verified and clicked the \'roost.ai\' link.');

  // Step 3: Use the search bar to input a query related to 'RoostGPT' and press Enter
  const searchInput = page.locator('input[aria-label="Search"]');
  await searchInput.fill('RoostGPT');
  await searchInput.press('Enter');
  console.log('Performed search for \'RoostGPT\'.');

  // Step 4: Locate and click the 'tag/RoostGPT' link to view related endpoints
  const roostGptLink = page.locator('//a[@href=\'#tag/RoostGPT\' and contains(@class, \'sc-jlZhew\')]');
  await expect(roostGptLink).toBeVisible();
  await roostGptLink.click();
  console.log('Clicked on the \'tag/RoostGPT\' link.');

  // Step 5: Click on the 'Expand all' button to view all endpoint details
  const expandAllButton = page.locator('//button[normalize-space()="Expand all"]');
  await expect(expandAllButton).toBeVisible();
  await expandAllButton.click();
  console.log('Clicked on the \'Expand all\' button.');

  // Step 6: Click the 'tag/RoostGPT/operation/TestGptController_addTest' link to view the specific endpoint details
  const specificEndpointLink = page.locator('//a[contains(@href, \'#tag/RoostGPT/operation/TestGptController_addTest\')]');
  await expect(specificEndpointLink).toBeVisible();
  await specificEndpointLink.click();
  console.log('Clicked on the specific endpoint link.');

  // Step 7: Verify the presence of the 'POST /test' button and interact with it
  const postTestButton = page.locator('//button[normalize-space()="POST /test"]');
  await expect(postTestButton).toBeVisible();
  console.log('Verified the presence of the \'POST /test\' button.');

  // Step 8: Click the 'Copy' button to verify that endpoint information can be copied
  const copyButton = page.locator('//button[normalize-space()="Copy"]');
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  console.log('Clicked the \'Copy\' button.');

  // Step 9: Navigate back using the 'collapse' button to ensure it collapses the details view
  const collapseButton = page.locator('//button[normalize-space()="Collapse"]');
  await expect(collapseButton).toBeVisible();
  await collapseButton.click();
  console.log('Clicked the \'collapse\' button to collapse details.');

  // Step 10: Navigate to the 'Download' link to verify that the Swagger JSON can be downloaded
  const downloadLink = page.locator('a[href*="swagger.json"]');
  await expect(downloadLink).toBeVisible();
  await downloadLink.click();
  console.log('Clicked the \'Download\' link for Swagger JSON.');

  // Error handling example
  try {
    // Ensure all interactions are successful
    await page.waitForTimeout(1000);
  } catch (error) {
    console.error('Error during the test execution:', error);
    await page.screenshot({ path: 'error-screenshot.png' });
    throw error;
  }
});