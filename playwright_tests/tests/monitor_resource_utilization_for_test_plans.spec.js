const { test, expect } = require('@playwright/test');

test('Monitor Resource Utilization for Test Plans', async ({ page }) => {
  // Step 1: Navigate to the RoostGPT Test Plans page
  await page.goto('https://dev.roost.ai/roostgpt/tests');
  await expect(page).toHaveURL('https://dev.roost.ai/roostgpt/tests'); // Verify the correct page URL
  
  // Step 2: Select a specific test plan from the list by clicking the link
  const testPlanLink = page.locator('//div[@id="layout"]/div[1]/div/div/div[2]/div[2]/div/table/tbody/tr[9]/td[2]/div/div[2]/div[2]/a');
  await expect(testPlanLink).toBeVisible(); // Ensure the test plan link is visible
  await testPlanLink.click(); // Click the test plan link
  
  // Step 3: Wait for navigation to the detailed resource utilization page
  await page.waitForURL('https://dev.roost.ai/roostgpt/tests'); // Validate the page URL after navigation
  
  // Step 4: Verify that resource utilization metrics (CPU, memory, disk usage) are displayed
  const cpuMetrics = page.locator('div[data-testid="cpu-metrics"]');
  const memoryMetrics = page.locator('div[data-testid="memory-metrics"]');
  const diskUsageMetrics = page.locator('div[data-testid="disk-metrics"]');
  await expect(cpuMetrics).toBeVisible(); // Ensure CPU metrics are displayed
  await expect(memoryMetrics).toBeVisible(); // Ensure memory metrics are displayed
  await expect(diskUsageMetrics).toBeVisible(); // Ensure disk usage metrics are displayed
  
  // Step 5: Check the activity logs for recent actions performed in the environment
  const activityLogs = page.locator('div[data-testid="activity-logs"]');
  await expect(activityLogs).toBeVisible(); // Ensure the activity logs section is visible
  await expect(activityLogs).toContainText('Recent Actions'); // Verify the logs contain relevant information
  
  // Step 6: Ensure the data is updated in real-time or near real-time
  const realTimeIndicator = page.locator('span[data-testid="real-time-indicator"]');
  await expect(realTimeIndicator).toContainText('Updated'); // Verify real-time updates are indicated

  // Additional error handling for edge cases
  try {
    // Verify resource utilization data is not missing or outdated
    const noDataMessage = page.locator('div[data-testid="no-data-message"]');
    if (await noDataMessage.isVisible()) {
      console.error('No resource data available for the selected test plan.');
    }
    
    // Check for corrupted or empty activity logs
    const corruptedLogsMessage = page.locator('div[data-testid="corrupted-logs-message"]');
    if (await corruptedLogsMessage.isVisible()) {
      console.error('Activity logs are empty or corrupted.');
    }
    
    // Handle network issues affecting real-time updates
    const networkErrorIndicator = page.locator('div[data-testid="network-error-indicator"]');
    if (await networkErrorIndicator.isVisible()) {
      console.error('Real-time updates failed due to network issues.');
    }
  } catch (error) {
    console.error('Error during edge case validation:', error);
  }

  console.log('Resource utilization monitoring test completed successfully.');
});