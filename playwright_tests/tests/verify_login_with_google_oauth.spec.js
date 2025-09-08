const { test, expect } = require('@playwright/test');

test('Verify Login with Google OAuth', async ({ page }) => {
  // Step 1: Navigate to the login page
  const loginPageUrl = 'https://dev.roost.ai/login';
  await page.goto(loginPageUrl);
  await expect(page).toHaveURL(loginPageUrl);
  console.log('Navigated to login page.');

  // Step 2: Verify the presence of the Google OAuth login button
  const googleLoginButton = page.locator("//a[@href='https://accounts.google.com/o/oauth2/v2/auth?scope=email%20profile%20openid&openid.realm&include_granted_scopes=true&response_type=token&client_id=985988082020-h5fipp07abkqn9qer08dtc6ve33dan9i.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'google')]");
  await expect(googleLoginButton).toBeVisible();
  console.log('Google OAuth login button is present.');

  // Step 3: Click on the Google OAuth login button
  await googleLoginButton.click();
  console.log('Clicked on Google OAuth login button.');

  // Step 4: Redirect to the Google authentication page
  const googleAuthPageUrl = 'https://accounts.google.com/';
  await page.waitForURL(googleAuthPageUrl, { timeout: 10000 });
  console.log('Redirected to Google authentication page.');

  // Step 5: Enter valid Google account credentials and submit
  try {
    const emailField = page.locator('input[type="email"]');
    await emailField.fill('testuser@gmail.com'); // Replace with valid credentials
    console.log('Entered email.');

    const nextButton = page.locator('button:has-text("Next")');
    await nextButton.click();
    console.log('Clicked Next after entering email.');

    const passwordField = page.locator('input[type="password"]');
    await passwordField.fill('TestPassword123'); // Replace with valid password
    console.log('Entered password.');

    await nextButton.click();
    console.log('Submitted credentials.');
  } catch (error) {
    console.error('Error entering credentials or submitting:', error);
    throw error;
  }

  // Step 6: Verify redirection back to the application dashboard
  const dashboardPageUrl = 'https://dev.roost.ai';
  await page.waitForURL(dashboardPageUrl, { timeout: 10000 });
  await expect(page).toHaveURL(dashboardPageUrl);
  console.log('Redirected back to the application dashboard.');

  // Step 7: Check if the user is successfully logged in and the dashboard is displayed
  const userDashboard = page.locator('.dashboard'); // Replace with actual dashboard selector
  await expect(userDashboard).toBeVisible();
  console.log('Dashboard is displayed, user successfully logged in.');

  // Error handling for edge cases
  try {
    // Example: Checking for session timeout or redirect issues
    const errorMessage = page.locator('.error-message'); // Replace with actual error message selector
    if (await errorMessage.isVisible()) {
      console.error('Error encountered during login workflow:', await errorMessage.innerText());
      throw new Error('Login failed due to session timeout or redirect issues.');
    }
  } catch (error) {
    console.error('Edge case handling error:', error);
    throw error;
  }
});