const { test, expect } = require('@playwright/test');

test('Test Okta Third-Party Login Functionality', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');
  await expect(page).toHaveURL('https://dev.roost.ai/login');

  // Step 2: Locate the Okta login button using the stable selector and click it
  try {
    const oktaLoginButton = page.locator("//a[@href='https://dev-53854943.okta.com/oauth2/default/v1/authorize?response_type=code&scope=openid%20profile%20email%20address&state=okta&client_id=0oa3x8katznHWlHeD5d7&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'okta')]");
    await expect(oktaLoginButton).toBeVisible();
    await oktaLoginButton.click();
    console.log('Clicked the Okta login button');
  } catch (error) {
    console.error('Error finding or clicking the Okta login button:', error);
    throw error;
  }

  // Step 3: Verify redirection to Okta's OAuth consent screen
  try {
    await page.waitForURL('https://dev-53854943.okta.com/*', { timeout: 10000 });
    console.log('Successfully navigated to Okta OAuth consent screen');
  } catch (error) {
    console.error('Redirection to Okta OAuth consent screen failed:', error);
    throw error;
  }

  // Step 4: Enter valid Okta credentials (assumed input elements for email and password)
  try {
    await page.fill('input[name="username"]', 'your-okta-username');
    await page.fill('input[name="password"]', 'your-okta-password');
    await page.click('input[type="submit"]');
    console.log('Entered Okta credentials and submitted the form');
  } catch (error) {
    console.error('Error entering Okta credentials:', error);
    throw error;
  }

  // Step 5: Authorize the application to access Okta account information
  try {
    const authorizeButton = page.locator('button:has-text("Authorize")');
    if (await authorizeButton.count() > 0) {
      await authorizeButton.click();
      console.log('Authorized application access');
    }
  } catch (error) {
    console.error('Error during application authorization:', error);
    throw error;
  }

  // Step 6: Check redirection back to the Roost platform's dashboard
  try {
    await page.waitForURL('https://dev.roost.ai/', { timeout: 10000 });
    console.log('Successfully redirected back to Roost platform dashboard');
  } catch (error) {
    console.error('Redirection back to Roost dashboard failed:', error);
    throw error;
  }

  // Step 7: Confirm the user's dashboard or homepage is displayed
  try {
    const dashboardElement = page.locator('text=Dashboard'); // Adjust based on actual dashboard identifier
    await expect(dashboardElement).toBeVisible();
    console.log('Dashboard is displayed');
  } catch (error) {
    console.error('Error verifying dashboard display:', error);
    throw error;
  }

  // Step 8: Ensure the user profile details are visible on the dashboard
  try {
    const profileDetails = page.locator('text=Profile'); // Adjust based on actual profile details identifier
    await expect(profileDetails).toBeVisible();
    console.log('User profile details are visible');
  } catch (error) {
    console.error('Error verifying user profile details:', error);
    throw error;
  }

  // Step 9: Logout from the application and verify logout is successful
  try {
    const logoutButton = page.locator('button:has-text("Logout")');
    await logoutButton.click();
    await page.waitForURL('https://dev.roost.ai/login', { timeout: 10000 });
    console.log('Successfully logged out');
  } catch (error) {
    console.error('Error during logout process:', error);
    throw error;
  }
});