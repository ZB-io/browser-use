const { test, expect } = require('@playwright/test');

test('Test Google Third-Party Login Functionality', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');

  // Step 2: Verify page loaded correctly
  await expect(page).toHaveURL('https://dev.roost.ai/login');

  // Step 3: Locate the Google login button using the provided selector
  const googleLoginButton = page.locator("//a[@href='https://accounts.google.com/o/oauth2/v2/auth?scope=email%20profile%20openid&openid.realm&include_granted_scopes=true&response_type=token&client_id=985988082020-h5fipp07abkqn9qer08dtc6ve33dan9i.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'google')]");

  // Step 4: Click the Google login button to initiate OAuth process
  await googleLoginButton.click();

  // Step 5: Verify redirection to Google's OAuth consent screen
  await page.waitForURL('https://accounts.google.com/*');
  
  // Handling Google Login (This part usually involves manual login due to CAPTCHA and security)
  // Assuming Google login is done manually or via a testing account setup
  
  // Step 6: Confirm redirection back to the Roost platform's dashboard
  await page.waitForURL('https://dev.roost.ai');

  // Step 7: Verify the visibility of the user dashboard or homepage
  await expect(page.locator('selector-for-dashboard')).toBeVisible();

  // Step 8: Check if the user's name or profile icon is visible on the dashboard
  await expect(page.locator('selector-for-profile-icon')).toBeVisible();

  // Step 9: Log out from the application and ensure successful logout
  const logoutButton = page.locator('selector-for-logout-button');
  await logoutButton.click();
  await page.waitForURL('https://dev.roost.ai/login');
  await expect(page).toHaveURL('https://dev.roost.ai/login');
});