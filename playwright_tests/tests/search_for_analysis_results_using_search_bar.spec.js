import { test, expect } from '@playwright/test';

test('Search for Analysis Results Using Search Bar', async ({ page }) => {
  // Step 1: Navigate to the Analysis page
  await page.goto('https://dev.roost.ai/roostgpt/analyses');
  await expect(page).toHaveURL('https://dev.roost.ai/roostgpt/analyses'); // Verify the page loaded correctly

  // Step 2: Locate and click the 'Analysis' link
  const analysisLink = page.locator("//a[@href='/roostgpt/analyses' and contains(@class, 'headerButton_collabButton__1E3Qx')]");
  await expect(analysisLink).toBeVisible(); // Verify the link is visible
  await analysisLink.click();
  await page.waitForURL('https://dev.roost.ai/roostgpt/analyses'); // Wait for navigation to complete

  // Step 3: Locate the search bar with the placeholder text 'Search'
  const searchBar = page.locator("[data-testid=\"events-search-box\"]");
  await expect(searchBar).toBeVisible(); // Verify the search bar is visible

  // Step 4: Type a valid query into the search bar
  const searchQuery = 'Environment Metrics';
  await searchBar.fill(searchQuery);

  // Step 5: Click the search button
  const searchButton = page.locator("[data-testid=\"events-search-box\"] + button"); // Assuming the search button is next to the search bar
  await expect(searchButton).toBeVisible(); // Verify the button is visible
  await searchButton.click();

  // Step 6: Verify the page updates with filtered analysis results
  const filteredResults = page.locator(".filtered-results"); // Replace with actual selector for filtered results
  await expect(filteredResults).toBeVisible(); // Verify filtered results are displayed
  await expect(filteredResults).toContainText(searchQuery); // Verify results are relevant to the search query

  // Step 7: Scroll through the filtered results
  await page.mouse.wheel(0, 500); // Simulate scrolling down
  await expect(filteredResults).toBeVisible(); // Verify results remain visible while scrolling

  // Step 8: Log out of the platform
  const logoutButton = page.locator("[data-testid=\"logout-button\"]"); // Replace with actual selector for logout
  await expect(logoutButton).toBeVisible(); // Verify the logout button is visible
  await logoutButton.click();
  await page.waitForURL('https://dev.roost.ai/login'); // Wait for navigation to login page

  // Final assertion: Verify no session-specific settings persist after logout
  await page.goto('https://dev.roost.ai/roostgpt/analyses'); // Navigate back to the Analysis page
  await expect(searchBar).toHaveValue(''); // Verify the search bar is cleared
});