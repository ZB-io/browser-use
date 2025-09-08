import { test, expect } from '@playwright/test';

test('Verify Login with GitHub OAuth', async ({ page }) => {
  // Step 1: Navigate to the login page
  const loginPageUrl = 'https://dev.roost.ai/login';
  await page.goto(loginPageUrl);
  
  // Verify URL of the login page
  await expect(page).toHaveURL(loginPageUrl);
  
  // Step 2: Verify the presence of the GitHub OAuth login button
  const githubLoginButton = page.locator("//a[@href='https://github.com/login/oauth/authorize?scope=user%3Aemail&client_id=0fc11ea1f52d5e2a8dcf&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'git')]");
  await expect(githubLoginButton).toBeVisible();
  
  // Step 3: Click on the GitHub OAuth login button
  await githubLoginButton.click();
  
  // Step 4: Redirect to the GitHub authentication page
  const githubAuthPageUrl = 'https://github.com/login';
  await page.waitForURL(githubAuthPageUrl);
  await expect(page).toHaveURL(githubAuthPageUrl);
  
  // Step 5: Enter valid GitHub account credentials and submit
  const usernameField = page.locator('input#login_field');
  const passwordField = page.locator('input#password');
  const signInButton = page.locator('input[type="submit"]');
  
  // Fill in credentials (replace with actual valid credentials in a secure way for testing)
  await usernameField.fill('your-username'); // Replace 'your-username' with actual username
  await passwordField.fill('your-password'); // Replace 'your-password' with actual password
  await signInButton.click();
  
  // Step 6: Verify redirection back to the application dashboard
  const dashboardPageUrl = 'https://dev.roost.ai';
  await page.waitForURL(dashboardPageUrl);
  await expect(page).toHaveURL(dashboardPageUrl);
  
  // Step 7: Check if the user is successfully logged in and the dashboard is displayed
  const dashboardElement = page.locator('div.dashboard'); // Replace 'div.dashboard' with a specific and reliable selector for the dashboard
  await expect(dashboardElement).toBeVisible();
});