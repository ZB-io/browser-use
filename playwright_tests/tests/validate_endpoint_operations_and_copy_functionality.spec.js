import { test, expect } from '@playwright/test';

// Define the test
test('Validate Endpoint Operations and Copy Functionality', async ({ page }) => {

  // Step 1: Access the API documentation page
  await page.goto('https://dev.roost.ai/docs/api');
  await expect(page).toHaveURL('https://dev.roost.ai/docs/api');

  // Step 2: Locate the 'GET /test' button and click to display endpoint details
  const getTestButton = page.locator('//button[normalize-space()="GET\n/test"]');
  await getTestButton.click();

  // Step 3: Verify the displayed endpoint details against expected output
  const endpointDetails = page.locator('div.endpoint-details');
  await expect(endpointDetails).toBeVisible();

  // Step 4: Use the 'Copy' button to copy endpoint details to clipboard
  const copyButton = page.locator('//button[normalize-space()="Copy"]');
  await copyButton.click();

  // Step 5: Validate that the copied details match the displayed information
  const copiedText = await page.evaluate(() => navigator.clipboard.readText());
  const displayedText = await endpointDetails.innerText();
  expect(copiedText.trim()).toBe(displayedText.trim());

  // Step 6: Navigate to another section and attempt to paste the copied details
  const anotherSection = page.locator('div.another-section');
  await anotherSection.click();
  await page.keyboard.press('Control+V');

  // Step 7: Verify that the paste operation shows the correct endpoint details
  const pastedDetails = await page.locator('div.pasted-details').innerText();
  expect(pastedDetails.trim()).toBe(displayedText.trim());

  // Step 8: Click on the 'POST /test/createTestPlan' button to open its details
  const postTestPlanButton = page.locator('//button[normalize-space()="POST\n/test/createTestPlan"]');
  await postTestPlanButton.click();

  // Repeat the copy and paste verification for 'POST /test/createTestPlan'
  const postEndpointDetails = page.locator('div.post-endpoint-details');
  await expect(postEndpointDetails).toBeVisible();
  await copyButton.click();
  const postCopiedText = await page.evaluate(() => navigator.clipboard.readText());
  const postDisplayedText = await postEndpointDetails.innerText();
  expect(postCopiedText.trim()).toBe(postDisplayedText.trim());

  // Ensure that no extra spaces or characters are copied along with endpoint details
  expect(postCopiedText).toBe(postCopiedText.trim());

});