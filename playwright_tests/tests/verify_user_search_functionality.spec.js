const { test, expect } = require('@playwright/test');

test('Verify User Search Functionality', async ({ page }) => {
  // Step 1: Navigate to https://dev.roost.ai/admin/app
  await page.goto('https://dev.roost.ai/admin/app');
  await expect(page).toHaveURL('https://dev.roost.ai/admin/app');
  console.log('Navigated to Admin page');

  // Step 2: Click on the Admin tab using its selector
  const adminTab = page.locator('[data-testid="admin-tab"]');
  await expect(adminTab).toBeVisible();
  await adminTab.click();
  console.log('Clicked on Admin tab');

  // Step 3: Type 'bhhavya.sureka' into the search field using its stable selector
  const searchField = page.locator('[data-testid="test"]');
  await expect(searchField).toBeVisible();
  await searchField.fill('bhhavya.sureka');
  console.log("Entered 'bhhavya.sureka' into the search field");

  // Step 4: Click the 'Apply' button to filter the results
  const applyButton = page.locator('button:has-text("Apply")');
  await expect(applyButton).toBeVisible();
  await applyButton.click();
  console.log('Clicked Apply button');

  // Step 5: Verify that the search results display only the user 'bhhavya.sureka'
  const searchResult = page.locator('text=bhhavya.sureka');
  await expect(searchResult).toBeVisible();
  console.log('Verified search results display user bhhavya.sureka');

  // Step 6: Clear the search field and repeat the search for 'harish'
  await searchField.fill('');
  await searchField.fill('harish');
  console.log("Entered 'harish' into the search field");
  await applyButton.click();
  console.log('Clicked Apply button for harish');

  // Step 7: Validate that the user 'harish' appears in the filtered results
  const harishResult = page.locator('text=harish');
  await expect(harishResult).toBeVisible();
  console.log('Verified search results display user harish');

  // Step 8: Attempt a search for a non-existent user and verify no results are displayed
  await searchField.fill('');
  await searchField.fill('nonexistentuser123');
  console.log("Entered 'nonexistentuser123' into the search field");
  await applyButton.click();
  console.log('Clicked Apply button for nonexistent user');
  const noResults = page.locator('text=No results found');
  await expect(noResults).toBeVisible();
  console.log('Verified no results are displayed for nonexistent user');

  // Step 9: Test the search functionality with special characters and validate error handling
  await searchField.fill('');
  await searchField.fill('!@#$%^&*');
  console.log("Entered special characters '!@#$%^&*' into the search field");
  await applyButton.click();
  console.log('Clicked Apply button for special characters');
  const errorMessage = page.locator('text=Invalid search query');
  await expect(errorMessage).toBeVisible();
  console.log('Verified error message displayed for invalid search query');

  // Step 10: Ensure the UI updates dynamically as the search criteria are modified
  await searchField.fill('');
  await searchField.fill('dynamicTest');
  const dynamicResult = page.locator('text=dynamicTest');
  await expect(dynamicResult).toBeVisible();
  console.log('Verified UI updates dynamically for modified search criteria');
});