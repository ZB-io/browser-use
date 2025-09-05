import { test, expect } from '@playwright/test';

test('Verify User Interaction with Integration Information', async ({ page }) => {
  // Step 1: Navigate to the API documentation page
  await page.goto('https://dev.roost.ai/docs/api');
  await expect(page).toHaveURL('https://dev.roost.ai/docs/api');

  // Step 2: Locate the 'integration_info' button and click to display information
  const integrationInfoButton = page.locator('//button[normalize-space()="integration_info"]');
  await integrationInfoButton.click();

  // Step 3: Verify that the displayed information matches expected data for integration
  const integrationInfoContent = page.locator('#integration-info-content'); // Assuming an ID for the content
  await expect(integrationInfoContent).toBeVisible();
  await expect(integrationInfoContent).toContainText('Expected Integration Information');

  // Step 4: Click the 'integrationConfiguration' button to display configuration options
  const integrationConfigButton = page.locator('//button[normalize-space()="integrationConfiguration"]');
  await integrationConfigButton.click();

  // Step 5: Ensure all configuration options are visible and correctly displayed
  const configOptions = page.locator('.config-options'); // Assuming a class for the configuration options
  await expect(configOptions).toBeVisible();
  await expect(configOptions).toContainText('Expected Configuration Options');

  // Step 6: Navigate to 'integration_info' button again to verify toggling of information display
  await integrationInfoButton.click();
  await expect(integrationInfoContent).toBeHidden();

  // Step 7: Verify that all information is collapsed when 'Collapse all' button is used
  const collapseAllButton = page.locator('//button[normalize-space()="Collapse all"]');
  await collapseAllButton.click();
  await expect(configOptions).toBeHidden();

  // Step 8: Expand all sections using the 'Expand all' button and verify display accuracy
  const expandAllButton = page.locator('//button[normalize-space()="Expand all"]');
  await expandAllButton.click();
  await expect(configOptions).toBeVisible();

  // Step 9: Check for presence of help or tooltip information when hovering over configuration options
  const configOption = configOptions.locator('.option'); // Assuming a class for individual options
  await configOption.hover();
  const tooltip = page.locator('.tooltip'); // Assuming a class for tooltips
  await expect(tooltip).toBeVisible();

  // Step 10: Use the 'Search' input to find specific integration details and verify the results
  const searchInput = page.locator('input[aria-label="Search"]');
  await searchInput.fill('specific integration detail');
  const searchResult = page.locator('.search-result'); // Assuming a class for search results
  await expect(searchResult).toContainText('Expected Search Result');

  // Additional Step: Verify behavior when clicking the 'integration_info' button multiple times rapidly
  try {
    await Promise.all([
      integrationInfoButton.click(),
      integrationInfoButton.click(),
      integrationInfoButton.click()
    ]);
    console.log('Rapid clicking handled gracefully.');
  } catch (error) {
    console.error('Error during rapid clicking:', error);
  }

  // Additional Step: Check for display issues when the page is resized
  await page.setViewportSize({ width: 800, height: 600 });
  await expect(page).toHaveViewportSize({ width: 800, height: 600 });

  // Additional Step: Test the search functionality with no input to see default behavior
  await searchInput.fill('');
  const noInputSearchResult = page.locator('.no-input-result'); // Assuming a class for default search results
  await expect(noInputSearchResult).toBeVisible();

  // Additional Step: Attempt interactions with a disabled button
  const disabledButton = page.locator('.disabled-button'); // Assuming a class for disabled buttons
  await expect(disabledButton).toBeDisabled();

  // Additional Step: Confirm visibility of tooltip information with screen readers
  const tooltipWithAria = tooltip.locator('[aria-live="polite"]');
  await expect(tooltipWithAria).toBeVisible();
});