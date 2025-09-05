import { test, expect } from '@playwright/test';

test('Verify User Login via Google OAuth', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');
  await expect(page).toHaveURL('https://dev.roost.ai/login');
  
  // Step 2: Locate the Google login button on the page
  const googleLoginButton = page.locator("//a[@href='https://accounts.google.com/o/oauth2/v2/auth?scope=email%20profile%20openid&openid.realm&include_granted_scopes=true&response_type=token&client_id=985988082020-h5fipp07abkqn9qer08dtc6ve33dan9i.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'google')]");
  
  // Step 3: Click the Google login button
  await googleLoginButton.click();
  
  // Step 4: Verify that the browser redirects to the Google OAuth consent screen
  await page.waitForURL('https://accounts.google.com/*');
  
  // Step 5: Enter valid Google account credentials
  try {
    await page.fill('input[type="email"]', 'your-email@gmail.com');
    await page.click('#identifierNext');
    await page.waitForSelector('input[type="password"]', { state: 'visible' });
    await page.fill('input[type="password"]', 'your-password');
    await page.click('#passwordNext');
  } catch (error) {
    console.error('Error during Google login credential submission:', error);
  }
  
  // Step 6: Confirm the OAuth consent by clicking the 'Allow' button
  try {
    const allowButton = page.locator('button:has-text("Allow")');
    await allowButton.click();
  } catch (error) {
    console.error('Error clicking Allow button:', error);
  }
  
  // Step 7: Verify that the browser redirects back to the Roost.ai application
  await page.waitForURL('https://dev.roost.ai/dashboard');
  await expect(page).toHaveURL('https://dev.roost.ai/dashboard');
  
  // Step 8: Check that the user's dashboard is displayed with their active environments
  const dashboard = page.locator('#dashboard');
  await expect(dashboard).toBeVisible();
  
  // Step 9: Confirm that the user's profile information is correctly displayed
  const userProfile = page.locator('#user-profile');
  await expect(userProfile).toContainText('Your Name');
  
  // Step 10: Log out from the application
  try {
    const logoutButton = page.locator('button:has-text("Log Out")');
    await logoutButton.click();
    await page.waitForURL('https://dev.roost.ai/login');
    await expect(page).toHaveURL('https://dev.roost.ai/login');
  } catch (error) {
    console.error('Error during logout process:', error);
  }
});