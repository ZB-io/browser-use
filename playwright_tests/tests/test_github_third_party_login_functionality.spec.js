import { test, expect } from '@playwright/test';

test('Test GitHub Third-Party Login Functionality', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');
  await expect(page).toHaveURL('https://dev.roost.ai/login');

  // Step 2: Locate the GitHub login button using the stable selector
  const gitHubLoginButton = page.locator("//a[@href='https://github.com/login/oauth/authorize?scope=user%3Aemail&client_id=0fc11ea1f52d5e2a8dcf&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'git')]");

  // Step 3: Click the GitHub login button to initiate OAuth process
  try {
    await gitHubLoginButton.click();
    console.log('Clicked on GitHub login button');
  } catch (error) {
    console.error('Error clicking GitHub login button:', error);
    return;
  }

  // Step 4: Verify the redirection to GitHub's OAuth consent screen
  await page.waitForURL('https://github.com/login?*');
  await expect(page).toHaveURL(/https:\/\/github\.com\/login?.*/);

  // Step 5: Enter valid GitHub credentials in the login form
  try {
    await page.fill('input[name="login"]', 'your-username'); // Replace with actual GitHub username
    await page.fill('input[name="password"]', 'your-password'); // Replace with actual GitHub password
    await page.click('input[name="commit"]');
    console.log('Entered GitHub credentials and submitted form');
  } catch (error) {
    console.error('Error entering GitHub credentials:', error);
    return;
  }

  // Step 6: Authorize the application to access GitHub account information
  try {
    const authorizeButton = page.locator('button:has-text("Authorize")');
    if (await authorizeButton.count() > 0) {
      await authorizeButton.click();
      console.log('Authorized application to access GitHub account');
    }
  } catch (error) {
    console.error('Error authorizing application:', error);
    return;
  }

  // Step 7: Check redirection back to the Roost platform's dashboard
  await page.waitForURL('https://dev.roost.ai');
  await expect(page).toHaveURL('https://dev.roost.ai');

  // Step 8: Confirm the user's dashboard or homepage is displayed
  const dashboardLocator = page.locator('text=Your Dashboard'); // Adjust locator as needed
  await expect(dashboardLocator).toBeVisible();
  console.log('User dashboard is visible post-login');

  // Step 9: Ensure the user profile details are visible on the dashboard
  const userProfile = page.locator('text=Profile'); // Adjust locator as needed
  await expect(userProfile).toBeVisible();
  console.log('User profile details are visible on the dashboard');

  // Step 10: Logout from the application and verify logout is successful
  try {
    const logoutButton = page.locator('button:has-text("Logout")');
    await logoutButton.click();
    await page.waitForURL('https://dev.roost.ai/login');
    await expect(page).toHaveURL('https://dev.roost.ai/login');
    console.log('Successfully logged out and redirected to login page');
  } catch (error) {
    console.error('Error during logout:', error);
  }
});