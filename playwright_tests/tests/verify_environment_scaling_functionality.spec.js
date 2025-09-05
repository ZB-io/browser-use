import { test, expect } from '@playwright/test';

test('Verify Environment Scaling Functionality', async ({ page }) => {
  // Step 1: Navigate to the Roost platform
  await page.goto('https://dev.roost.ai');
  await expect(page).toHaveURL('https://dev.roost.ai');

  // Step 2: Log in to the Roost platform with valid credentials
  try {
    await page.fill('input[name="username"]', 'your-username');
    await page.fill('input[name="password"]', 'your-password');
    await page.click('button[type="submit"]');
    await page.waitForNavigation();  // Wait for navigation post-login
    console.log('Logged in successfully');
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }

  // Step 3: Navigate to the user's dashboard
  try {
    const dashboardLink = page.locator('a:has-text("Dashboard")');
    await dashboardLink.click();
    await page.waitForNavigation();
    console.log('Navigated to dashboard');
  } catch (error) {
    console.error('Failed to navigate to dashboard:', error);
    throw error;
  }

  // Step 4: Select an active environment to scale
  try {
    const activeEnvironment = page.locator('.environment.active');
    await activeEnvironment.click();
    console.log('Selected active environment');
  } catch (error) {
    console.error('Failed to select active environment:', error);
    throw error;
  }

  // Step 5: Click the 'Scale Environment' button
  try {
    const scaleButton = page.locator('//button[contains(@class, "scale-environment")]');
    await scaleButton.click();
    console.log('Clicked Scale Environment button');
  } catch (error) {
    console.error('Failed to click Scale Environment button:', error);
    throw error;
  }

  // Step 6: Choose between automatic scaling or manual scaling
  try {
    // Assuming a selector to choose scaling type
    const scalingOption = page.locator('input[name="scalingType"][value="automatic"]');
    await scalingOption.check();
    console.log('Selected automatic scaling');
    
    // Set conditions for automatic scaling
    await page.fill('input[name="cpuThreshold"]', '70');
    console.log('Set CPU usage threshold for automatic scaling');
  } catch (error) {
    console.error('Failed to set scaling options:', error);
    throw error;
  }

  // Step 7: Submit the scaling request
  try {
    const submitButton = page.locator('button[type="submit"]:has-text("Submit")');
    await submitButton.click();
    await page.waitForNavigation();
    console.log('Submitted scaling request');
  } catch (error) {
    console.error('Failed to submit scaling request:', error);
    throw error;
  }

  // Step 8: Monitor the environment for changes in resource allocation
  try {
    const resourceAllocation = page.locator('.resource-allocation');
    await expect(resourceAllocation).toBeVisible();
    console.log('Resource allocation updated');
  } catch (error) {
    console.error('Failed to verify resource allocation:', error);
    throw error;
  }

  // Step 9: Verify that the environment scales according to the settings
  try {
    const performanceMetrics = page.locator('.performance-metrics');
    await expect(performanceMetrics).toContainText('CPU: 70%');
    console.log('Environment scaled according to settings');
  } catch (error) {
    console.error('Environment did not scale as expected:', error);
    throw error;
  }
});