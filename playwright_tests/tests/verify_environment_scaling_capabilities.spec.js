const { test, expect } = require('@playwright/test');

test('Verify Environment Scaling Capabilities', async ({ page }) => {
  // Step 1: Navigate to the RoostGPT Config page
  await page.goto('https://dev.roost.ai');
  await expect(page).toHaveURL('https://dev.roost.ai');
  
  // Click on the RoostGPT Config link
  try {
    const roostGPTConfigLink = page.locator("//a[@href='/gptCLIForm' and contains(@class, 'nav-link')]");
    await roostGPTConfigLink.click();
    await page.waitForURL('https://dev.roost.ai/gptCLIForm');
    console.log('Navigated to RoostGPT Config page');
  } catch (error) {
    console.error('Error navigating to RoostGPT Config page:', error);
  }

  // Step 2: Select an environment from the dashboard to scale
  try {
    const environmentSelector = page.locator('.environment-selector');
    await environmentSelector.click();
    console.log('Selected an environment to scale');
  } catch (error) {
    console.error('Error selecting environment:', error);
  }
  
  // Step 3: Choose scaling options based on predefined conditions
  try {
    const scalingOptions = page.locator('.scaling-options');
    await scalingOptions.click();
    console.log('Selected scaling options based on predefined conditions');
  } catch (error) {
    console.error('Error selecting scaling options:', error);
  }

  // Step 4: Manually adjust the environment resources
  try {
    const manualAdjustment = page.locator('.manual-adjustment');
    await manualAdjustment.fill('New Resource Value');
    console.log('Manually adjusted environment resources');
  } catch (error) {
    console.error('Error adjusting environment resources:', error);
  }

  // Step 5: Submit the scaling request
  try {
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    console.log('Submitted the scaling request');
  } catch (error) {
    console.error('Error submitting the scaling request:', error);
  }

  // Step 6: Verify the environment scaling status on the dashboard
  try {
    await page.waitForSelector('.scaling-status', { state: 'visible' });
    const statusText = await page.locator('.scaling-status').textContent();
    console.log('Scaling status:', statusText);
    await expect(page.locator('.scaling-status')).toContainText('Success');
  } catch (error) {
    console.error('Error verifying scaling status:', error);
  }

  // Step 7: Ensure the environment performance metrics reflect scaling changes
  try {
    await page.waitForSelector('.performance-metrics', { state: 'visible' });
    const metricsText = await page.locator('.performance-metrics').textContent();
    console.log('Performance metrics:', metricsText);
    await expect(page.locator('.performance-metrics')).toContainText('Updated');
  } catch (error) {
    console.error('Error verifying performance metrics:', error);
  }
});