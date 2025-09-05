import { test, expect } from '@playwright/test';

test('Test Search Functionality Across API Documentation', async ({ page }) => {
  // Page URL
  const apiDocsUrl = 'https://dev.roost.ai/docs/api';

  // Open the API documentation page
  await page.goto(apiDocsUrl);
  await expect(page).toHaveURL(apiDocsUrl);

  // Locate the search input with 'Search' aria-label and focus on it
  const searchInput = page.locator('input[aria-label="Search"]');
  await expect(searchInput).toBeVisible();
  await searchInput.focus();

  // Enter a keyword related to 'TestGptController' and press Enter
  const searchKeyword = 'TestGptController';
  await searchInput.fill(searchKeyword);
  await page.keyboard.press('Enter');

  // Verify that the search results display only relevant endpoints
  // Assuming there's a section or element that lists search results
  const searchResults = page.locator('.search-results'); // Replace with a specific selector if available
  await expect(searchResults).toBeVisible();
  await expect(searchResults).toContainText('TestGptController');

  // Click on a search result to ensure it navigates to the correct endpoint section
  const firstResult = searchResults.locator('a').first(); // Assuming results are links
  await firstResult.click();
  await page.waitForNavigation();
  await expect(page).toHaveURL(/#TestGptController/);

  // Clear the search input and enter a non-existent keyword
  await searchInput.fill('');
  const nonExistentKeyword = 'NonExistentKeyword123';
  await searchInput.fill(nonExistentKeyword);
  await page.keyboard.press('Enter');

  // Verify that the system displays an appropriate 'no results' message
  const noResultsMessage = page.locator('.no-results-message'); // Replace with real selector
  await expect(noResultsMessage).toBeVisible();
  await expect(noResultsMessage).toContainText('No results found');

  // Test the search with special characters to ensure the system handles input correctly
  const specialCharKeyword = '!@#$%^&*()';
  await searchInput.fill(specialCharKeyword);
  await page.keyboard.press('Enter');
  // Expectation for special characters - may vary based on implementation
  await expect(searchResults).not.toBeVisible();

  // Check the responsiveness of the search feature by entering a long query
  const longQuery = 'a'.repeat(1000); // Example long query
  await searchInput.fill(longQuery);
  await page.keyboard.press('Enter');
  // Expectation: page should not crash or hang
  await page.waitForTimeout(1000); // Waiting to observe responsiveness

  // Verify that the search input field clears correctly when reset
  await searchInput.fill('');
  await expect(searchInput).toHaveValue('');
});