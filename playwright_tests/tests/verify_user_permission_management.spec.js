import { test, expect } from '@playwright/test';

test('Verify User Permission Management', async ({ page }) => {
  // Step 1: Log in as an administrator to the Roost platform
  await page.goto('https://dev.roost.ai');
  // Assuming login process involves filling in credentials and submitting a form
  await page.fill('input[name="username"]', 'admin_username');
  await page.fill('input[name="password"]', 'admin_password');
  await page.click('button[type="submit"]');
  await page.waitForURL('https://dev.roost.ai/dashboard'); // Assuming this is the post-login URL

  // Step 2: Navigate to the user management section
  await page.click('nav >> text=User Management');
  await page.waitForURL('https://dev.roost.ai/user-management');

  // Step 3: Select a user from the list to modify permissions
  await page.click('table >> text=Specific User');

  // Step 4: Click on the 'Edit Permissions' button
  const editPermissionsButton = page.locator('//button[contains(@class, \'edit-permissions\')]');
  await editPermissionsButton.click();

  // Step 5: Adjust the user\'s access levels and permissions
  await page.check('input[name="permission1"]');
  await page.uncheck('input[name="permission2"]');

  // Step 6: Confirm the changes by clicking the 'Save' button
  await page.click('button:has-text("Save")');

  // Step 7: Verify that the permission updates are successfully applied
  await page.waitForSelector('text=Permissions updated successfully');
  await expect(page.locator('text=Permissions updated successfully')).toBeVisible();

  // Step 8: Log out and log in as the modified user to check new permissions
  await page.click('button[aria-label="Logout"]');
  await page.waitForURL('https://dev.roost.ai/login');
  await page.fill('input[name="username"]', 'modified_user');
  await page.fill('input[name="password"]', 'modified_user_password');
  await page.click('button[type="submit"]');
  await page.waitForURL('https://dev.roost.ai/dashboard');

  // Step 9: Ensure the user can only access the permitted sections of the platform
  await page.click('nav >> text=Allowed Section');
  await expect(page).toHaveURL('https://dev.roost.ai/allowed-section');
  await page.click('nav >> text=Restricted Section');
  await expect(page.locator('text=Access Denied')).toBeVisible();

  // Step 10: Revert the permissions to the original state as necessary
  await page.click('button[aria-label="Logout"]');
  await page.waitForURL('https://dev.roost.ai/login');
  await page.fill('input[name="username"]', 'admin_username');
  await page.fill('input[name="password"]', 'admin_password');
  await page.click('button[type="submit"]');
  await page.waitForURL('https://dev.roost.ai/dashboard');
  await page.click('nav >> text=User Management');
  await page.waitForURL('https://dev.roost.ai/user-management');
  await page.click('table >> text=Specific User');
  await editPermissionsButton.click();
  await page.uncheck('input[name="permission1"]');
  await page.check('input[name="permission2"]');
  await page.click('button:has-text("Save")');
});