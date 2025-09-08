const { test, expect } = require('@playwright/test');

test('Verify Navigation to Documentation Page', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');
  
  // Verify the URL of the login page
  await expect(page).toHaveURL('https://dev.roost.ai/login');
  
  // Step 2: Verify the presence of the 'Documentation' link in the footer
  const documentationLink = page.locator("//a[@href='https://docs.roost.ai' and contains(@class, 'footer-item')]");
  await expect(documentationLink).toBeVisible();
  await expect(documentationLink).toContainText('Documentation');

  // Step 3: Click on the 'Documentation' link
  try {
    await documentationLink.click();
    console.log('Clicked on the Documentation link.');
  } catch (error) {
    console.error('Error clicking on the Documentation link:', error);
    throw error; // Rethrow the error for test failure
  }

  // Step 4: Redirect to the documentation page
  await page.waitForURL('https://docs.roost.ai');
  
  // Verify the URL of the documentation page
  await expect(page).toHaveURL('https://docs.roost.ai');
  console.log('Successfully navigated to the Documentation page.');

  // Step 5: Verify the page title and content
  const documentationTitle = page.locator('h1'); // Assuming the title is an <h1> element
  await expect(documentationTitle).toBeVisible();
  await expect(documentationTitle).toContainText('Documentation'); // Update with the actual expected text
  
  console.log('Verified the title and content of the Documentation page.');

  // Additional Performance Metric: Measure page load time
  try {
    const startTime = Date.now();
    await page.goto('https://docs.roost.ai'); // Reload the page for performance testing
    const endTime = Date.now();
    const loadTime = endTime - startTime;
    console.log(`Documentation page loaded in ${loadTime} ms.`);
  } catch (error) {
    console.error('Error measuring page load time:', error);
  }
});