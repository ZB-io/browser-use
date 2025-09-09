import { test, expect } from '@playwright/test';

test('View Detailed Analysis Metrics', async ({ page }) => {
  // Step 1: Navigate to the Analysis page using the 'Analysis' link
  await page.goto('https://dev.roost.ai/roostgpt/analyses');
  await expect(page).toHaveURL('https://dev.roost.ai/roostgpt/analyses');
  
  // Click on the 'Analysis' link using the selector provided
  try {
    const analysisLink = page.locator("//a[@href='/roostgpt/analyses' and contains(@class, 'headerButton_collabButton__1E3Qx')]");
    await analysisLink.click();
    console.log('Clicked on the Analysis link.');
  } catch (error) {
    console.error('Error clicking on the Analysis link:', error);
    throw error;
  }
  
  // Step 2: Locate an analysis entry in the displayed results
  try {
    const analysisEntry = page.locator('.analysis-entry'); // Assuming class name for analysis entries
    await expect(analysisEntry.first()).toBeVisible();
    console.log('Located analysis entry.');
  } catch (error) {
    console.error('Error locating analysis entry:', error);
    throw error;
  }
  
  // Step 3: Click on the selected analysis entry
  try {
    const analysisEntry = page.locator('.analysis-entry');
    await analysisEntry.first().click();
    await page.waitForNavigation(); // Wait for navigation to the detailed view
    console.log('Clicked on the analysis entry and navigated to the detailed view.');
  } catch (error) {
    console.error('Error clicking on the analysis entry:', error);
    throw error;
  }
  
  // Step 4: Verify that a detailed view of the analysis data is displayed
  try {
    const detailedView = page.locator('.detailed-analysis-view'); // Assuming class name for detailed view
    await expect(detailedView).toBeVisible();
    console.log('Verified that detailed analysis view is displayed.');
  } catch (error) {
    console.error('Error verifying detailed analysis view:', error);
    throw error;
  }
  
  // Step 5: Ensure that metrics such as resource utilization, activity logs, and error rates are visible
  try {
    const resourceUtilization = page.locator('.resource-utilization');
    const activityLogs = page.locator('.activity-logs');
    const errorRates = page.locator('.error-rates');
    
    await expect(resourceUtilization).toBeVisible();
    await expect(activityLogs).toBeVisible();
    await expect(errorRates).toBeVisible();
    
    console.log('Verified resource utilization, activity logs, and error rates are visible.');
  } catch (error) {
    console.error('Error verifying detailed metrics visibility:', error);
    throw error;
  }
  
  // Step 6: Interact with any expandable sections within the detailed view to confirm their functionality
  try {
    const expandableSection = page.locator('.expandable-section'); // Assuming class name for expandable sections
    if (await expandableSection.count() > 0) {
      await expandableSection.first().click(); // Expand the first section
      await expect(expandableSection.first()).toHaveClass(/expanded/); // Check for expanded state
      console.log('Interacted with expandable section and confirmed its functionality.');
    } else {
      console.log('No expandable sections found.');
    }
  } catch (error) {
    console.error('Error interacting with expandable sections:', error);
    throw error;
  }
  
  // Step 7: Return to the main Analysis page and verify no additional data is retained from the detailed view
  try {
    await page.goto('https://dev.roost.ai/roostgpt/analyses');
    await expect(page).toHaveURL('https://dev.roost.ai/roostgpt/analyses');
    
    // Ensure no data from the detailed view is retained (example assertion)
    const residualData = page.locator('.detailed-analysis-view');
    await expect(residualData).not.toBeVisible();
    
    console.log('Returned to the main Analysis page and verified no residual data is retained.');
  } catch (error) {
    console.error('Error returning to the main Analysis page or verifying residual data:', error);
    throw error;
  }
});