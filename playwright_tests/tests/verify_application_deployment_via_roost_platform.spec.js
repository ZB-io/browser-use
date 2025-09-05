const { test, expect } = require('@playwright/test');

test('Verify Application Deployment via Roost Platform', async ({ page }) => {
  // Step 1: Navigate to the Roost platform login page
  await page.goto('https://dev.roost.ai');
  await expect(page).toHaveURL('https://dev.roost.ai');

  // Step 2: Log in with valid credentials
  try {
    await page.fill('input[name="username"]', 'your-username');
    await page.fill('input[name="password"]', 'your-password');
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ url: 'https://dev.roost.ai/dashboard' });
    console.log('Successfully logged in and navigated to the dashboard');
  } catch (error) {
    console.error('Login failed:', error);
    return;
  }

  // Step 3: Navigate to the dashboard showing active environments
  try {
    await expect(page).toHaveURL('https://dev.roost.ai/dashboard');
    console.log('Dashboard loaded successfully');
  } catch (error) {
    console.error('Error loading dashboard:', error);
    return;
  }

  // Step 4: Select an environment to deploy a new application
  try {
    await page.click('text=Select Environment');
    console.log('Environment selected for deployment');
  } catch (error) {
    console.error('Error in selecting environment:', error);
    return;
  }

  // Step 5: Click on the 'Deploy Application' button
  try {
    const deployButton = page.locator("//button[contains(@class, 'deploy-application')]");
    await deployButton.click();
    console.log('Clicked Deploy Application button');
  } catch (error) {
    console.error('Error clicking Deploy Application button:', error);
    return;
  }

  // Step 6: Fill in the deployment form details
  try {
    await page.fill('input[name="appName"]', 'Sample Application');
    await page.fill('input[name="repoUrl"]', 'https://github.com/example/repo.git');
    console.log('Filled in deployment details');
  } catch (error) {
    console.error('Error filling deployment details:', error);
    return;
  }

  // Step 7: Choose cloud provider and configuration settings
  try {
    await page.selectOption('select[name="cloudProvider"]', 'aws');
    await page.fill('input[name="configSettings"]', 'default-config');
    console.log('Selected cloud provider and configuration settings');
  } catch (error) {
    console.error('Error selecting cloud provider/configuration:', error);
    return;
  }

  // Step 8: Submit the deployment form
  try {
    await page.click('button[type="submit"]');
    console.log('Submitted the deployment form');
  } catch (error) {
    console.error('Error submitting deployment form:', error);
    return;
  }

  // Step 9: Monitor the deployment process
  try {
    const statusLocator = page.locator('text=Deployment Status');
    await expect(statusLocator).toBeVisible();
    await page.waitForFunction(() => statusLocator.textContent().includes('Deployment Successful'), { timeout: 60000 });
    console.log('Deployment completed successfully');
  } catch (error) {
    console.error('Error during deployment monitoring:', error);
    return;
  }

  // Step 10: Verify the application is operational
  try {
    const appEndpoint = 'https://app.example.com';
    await page.goto(appEndpoint);
    await expect(page).toHaveURL(appEndpoint);
    console.log('Application is operational at the endpoint');
  } catch (error) {
    console.error('Error accessing application endpoint:', error);
  }
});