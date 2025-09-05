import { test, expect } from '@playwright/test';

test('Test Microsoft Third-Party Login Functionality', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://dev.roost.ai/login');
  await expect(page).toHaveURL('https://dev.roost.ai/login');
  
  // Step 2: Locate the Microsoft login button using the stable selector
  const microsoftLoginButton = page.locator("//a[@href='https://login.microsoftonline.com/common/oauth2/v2.0/authorize?response_type=code&scope=user.read&state=azure&client_id=946156a9-5142-4469-b79f-bdcc9e76cf7f&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'azure')]");
  
  // Step 3: Click the Microsoft login button to initiate OAuth process
  await microsoftLoginButton.click();
  
  // Step 4: Verify the redirection to Microsoft's OAuth consent screen
  await page.waitForNavigation();
  await expect(page).toHaveURL(/https:\/\/login\.microsoftonline\.com\/.+/);

  // Step 5: Enter valid Microsoft credentials in the login form
  try {
    await page.fill('input[type="email"]', 'your-email@example.com');
    await page.click('input[type="submit"]');
    // Wait for password input to appear
    await page.waitForSelector('input[type="password"]', { timeout: 5000 });
    await page.fill('input[type="password"]', 'your-password');
    await page.click('input[type="submit"]');
  } catch (error) {
    console.error('Error during Microsoft login:', error);
    throw error;
  }

  // Step 6: Authorize the application to access Microsoft account information
  try {
    // Assuming there's a consent button to authorize
    const consentButton = page.locator('button:has-text("Accept")');
    if (await consentButton.count() > 0) {
      await consentButton.click();
    }
  } catch (error) {
    console.error('Error during authorization consent:', error);
    throw error;
  }
  
  // Step 7: Check redirection back to the Roost platform's dashboard
  await page.waitForNavigation();
  await expect(page).toHaveURL('https://dev.roost.ai');
  
  // Step 8: Confirm the user's dashboard or homepage is displayed
  const dashboardLocator = page.locator('div.dashboard');
  await expect(dashboardLocator).toBeVisible();

  // Step 9: Ensure the user profile details are visible on the dashboard
  const userProfile = page.locator('.user-profile');
  await expect(userProfile).toBeVisible();

  // Step 10: Logout from the application and verify logout is successful
  try {
    const logoutButton = page.locator('button:has-text("Logout")');
    await logoutButton.click();
    await page.waitForURL('https://dev.roost.ai/login');
    await expect(page).toHaveURL('https://dev.roost.ai/login');
  } catch (error) {
    console.error('Error during logout:', error);
    throw error;
  }
});