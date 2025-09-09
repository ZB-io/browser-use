import { test, expect } from '@playwright/test';

// Test to verify search functionality for Test Plans
test('Verify Search Functionality for Test Plans', async ({ page }) => {
  // Step 1: Navigate to the RoostGPT Test Plans page
  const testPlansPageUrl = 'https://dev.roost.ai/roostgpt/tests';
  await page.goto(testPlansPageUrl);

  // Verify the page loaded correctly
  await expect(page).toHaveURL(testPlansPageUrl);

  // Step 2: Locate the search input field
  const searchInput = page.locator('[data-testid="tests-search-box"]');

  // Ensure the search input field is visible and accessible
  await expect(searchInput).toBeVisible();
  await expect(searchInput).toBeEnabled();

  // Step 3: Type a valid test plan name into the search input field
  const testPlanName = 'Test Plan Alpha'; // Replace with a valid test plan name
  await searchInput.fill(testPlanName);

  // Step 4: Press 'Enter' key or click the search button
  await searchInput.press('Enter');

  // Step 5: Wait for the page to update with the search results
  await page.waitForNavigation();
  
  // Alternatively, wait for a specific element indicating search results are loaded
  const searchResultsContainer = page.locator('[data-testid="search-results-container"]');
  await expect(searchResultsContainer).toBeVisible();

  // Step 6: Verify that the test plans displayed match the search query
  const matchingResults = page.locator(`[data-testid="test-plan-item"]:has-text("${testPlanName}")`);
  await expect(matchingResults).toBeVisible();

  // Ensure no irrelevant test plans are shown
  const irrelevantResults = page.locator(`[data-testid="test-plan-item"]:not(:has-text("${testPlanName}"))`);
  await expect(irrelevantResults).not.toBeVisible();

  // Additional edge case handling
  const edgeCases = [
    '', // Empty input
    '!@#$%^&*()', // Special characters
    '123456', // Numbers only
    'a'.repeat(257), // Very long string (more than 256 characters)
    'NonExistentTestPlan1234' // Non-existent test plan name
  ];

  for (const edgeCase of edgeCases) {
    await searchInput.fill(edgeCase);
    await searchInput.press('Enter');
    await page.waitForNavigation();

    // Verify error message or empty results for invalid inputs
    const errorMessage = page.locator('[data-testid="search-error-message"]');
    const noResultsMessage = page.locator('[data-testid="no-results-message"]');
    const isEdgeCaseValid = edgeCase === ''; // Example logic: empty input may be valid
    if (!isEdgeCaseValid) {
      await expect(errorMessage.or(noResultsMessage)).toBeVisible();
    } else {
      await expect(searchResultsContainer).toBeVisible();
    }
  }
});