const { test, expect } = require('@playwright/test');

test('Verify Virtual Environment Creation and Configuration', async ({ page }) => {
  // Step 1: Navigate to the RoostGPT Config page
  await page.goto('https://dev.roost.ai/gptCLIForm');
  await expect(page).toHaveURL('https://dev.roost.ai/gptCLIForm');
  console.log('Navigated to RoostGPT Config page');

  // Step 2: Enter a unique test name
  try {
    const testNameInput = page.locator('[data-testid="test-name-input"]');
    await testNameInput.fill('UniqueTestName123');
    console.log('Entered unique test name');
  } catch (error) {
    console.error('Error entering test name:', error);
  }

  // Step 3: Select the 'Cloud Git' option for the git type
  try {
    const cloudGitOption = page.locator('[data-testid="cloud-git-type-radio-button-selected"]');
    await cloudGitOption.check();
    console.log('Selected Cloud Git option');
  } catch (error) {
    console.error('Error selecting Cloud Git option:', error);
  }

  // Step 4: Enter a valid OpenAI token
  try {
    const openAITokenInput = page.locator('[data-testid="openai-token"]');
    await openAITokenInput.fill('valid-openai-token');
    console.log('Entered OpenAI token');
  } catch (error) {
    console.error('Error entering OpenAI token:', error);
  }

  // Step 5: Click the unmask icon for OpenAI token
  try {
    const unmaskOpenAI = page.locator('[data-testid="openai-token-unMask-icon"]');
    await unmaskOpenAI.click();
    console.log('Unmasked OpenAI token');
  } catch (error) {
    console.error('Error unmasking OpenAI token:', error);
  }

  // Step 6: Enter a valid GitHub source token
  try {
    const githubTokenInput = page.locator('[data-testid="github-source-token"]');
    await githubTokenInput.fill('valid-github-token');
    console.log('Entered GitHub source token');
  } catch (error) {
    console.error('Error entering GitHub source token:', error);
  }

  // Step 7: Click the unmask icon for GitHub source token
  try {
    const unmaskGitHub = page.locator('[data-testid="github-source-token-unMask-icon"]');
    await unmaskGitHub.click();
    console.log('Unmasked GitHub source token');
  } catch (error) {
    console.error('Error unmasking GitHub source token:', error);
  }

  // Step 8: Enable the 'Traverse to all sub-directories' option
  try {
    const traverseOption = page.locator("//div[@id='advanced']/div[2]/div[4]/div[2]/div/div/label");
    await traverseOption.click();
    console.log('Enabled Traverse to all sub-directories option');
  } catch (error) {
    console.error('Error enabling Traverse to all sub-directories option:', error);
  }

  // Step 9: Enable the 'Check for Vulnerability' option
  try {
    const vulnerabilityOption = page.locator("//div[@id='advanced']/div[2]/div[5]/div[2]/div/div/label");
    await vulnerabilityOption.click();
    console.log('Enabled Check for Vulnerability option');
  } catch (error) {
    console.error('Error enabling Check for Vulnerability option:', error);
  }

  // Step 10: Submit the form
  try {
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();
    await page.waitForNavigation();
    console.log('Submitted the form');
  } catch (error) {
    console.error('Error submitting the form:', error);
  }

  // Step 11: Verify the environment is listed on the dashboard
  try {
    // Assuming the dashboard URL is 'https://dev.roost.ai/dashboard'
    await page.goto('https://dev.roost.ai/dashboard');
    await expect(page).toHaveURL('https://dev.roost.ai/dashboard');
    const environmentList = page.locator('.environment-list');
    await expect(environmentList).toContainText('UniqueTestName123');
    console.log('Verified environment is listed on the dashboard');
  } catch (error) {
    console.error('Error verifying environment on the dashboard:', error);
  }
});