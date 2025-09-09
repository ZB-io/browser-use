const { test, expect } = require('@playwright/test');

test('Verify Admin Role Assignment Functionality', async ({ page }) => {
  // Step 1: Navigate to the admin application page
  await page.goto('https://dev.roost.ai/admin/app');
  await expect(page).toHaveURL('https://dev.roost.ai/admin/app');
  console.log('Navigated to the admin application page.');

  // Step 2: Verify the presence of the Admin tab
  const adminTab = page.locator('[data-testid="admin-tab"]');
  await expect(adminTab).toBeVisible();
  console.log('Verified the presence of the Admin tab.');

  // Step 3: Click on the Admin tab to open the user management interface
  await adminTab.click();
  await page.waitForURL('https://dev.roost.ai/admin/app');
  console.log('Clicked on the Admin tab and navigated to the user management interface.');

  // Step 4: Locate the user 'bhhavya.sureka' using the stable selector for the user entry
  const userEntry = page.locator('//div[@id="layout"]/div[1]/div/div/div[2]/div/div/div[2]/div/div/table/tbody/tr[1]/td[1]/div/div[2]/div[2]/a');
  await expect(userEntry).toBeVisible();
  await expect(userEntry).toHaveText('bhhavya.sureka');
  console.log('Located the user "bhhavya.sureka".');

  // Step 5: Click on the 'Make Admin' button next to 'bhhavya.sureka'
  const makeAdminButton = page.locator('//div[@id="layout"]/div[1]/div/div/div[2]/div/div/div[2]/div/div/table/tbody/tr[1]/td[1]/div/div[2]/div[3]/button[contains(text(),"Make Admin")]');
  await expect(makeAdminButton).toBeVisible();
  await makeAdminButton.click();
  console.log('Clicked on the "Make Admin" button.');

  // Step 6: Confirm the role assignment action in the modal dialog
  const confirmButton = page.locator('button:has-text("Confirm")');
  await expect(confirmButton).toBeVisible();
  await confirmButton.click();
  console.log('Confirmed the role assignment action.');

  // Step 7: Verify that the user role updates to 'Admin' in the user interface
  const updatedRole = page.locator('//div[@id="layout"]/div[1]/div/div/div[2]/div/div/div[2]/div/div/table/tbody/tr[1]/td[1]/div/div[2]/div[2]/span[contains(text(),"Admin")]');
  await expect(updatedRole).toBeVisible();
  await expect(updatedRole).toHaveText('Admin');
  console.log('Verified that the user role updated to "Admin" in the user interface.');

  // Step 8: Log out and log in using the user 'bhhavya.sureka' credentials
  const logoutButton = page.locator('button:has-text("Logout")');
  await logoutButton.click();
  await page.waitForURL('https://dev.roost.ai/login');
  console.log('Logged out as the administrator.');

  await page.locator('input[name="username"]').fill('bhhavya.sureka');
  await page.locator('input[name="password"]').fill('valid-password'); // Replace with actual password
  const loginButton = page.locator('button:has-text("Login")');
  await loginButton.click();
  await page.waitForURL('https://dev.roost.ai/admin/app');
  console.log('Logged in as user "bhhavya.sureka".');

  // Step 9: Validate that the user now has admin permissions by accessing admin-specific features
  const adminFeature = page.locator('[data-testid="admin-feature"]'); // Replace with actual admin feature selector
  await expect(adminFeature).toBeVisible();
  console.log('Validated that the user now has admin permissions.');

  // Step 10: Log back in as the original administrator
  await logoutButton.click();
  await page.waitForURL('https://dev.roost.ai/login');
  console.log('Logged out as user "bhhavya.sureka".');

  await page.locator('input[name="username"]').fill('admin-username'); // Replace with actual admin username
  await page.locator('input[name="password"]').fill('valid-password'); // Replace with actual admin password
  await loginButton.click();
  await page.waitForURL('https://dev.roost.ai/admin/app');
  console.log('Logged back in as the original administrator.');

  // Step 11: Ensure the audit logs correctly capture the role assignment action
  const auditLogTab = page.locator('[data-testid="audit-log-tab"]');
  await auditLogTab.click();
  await page.waitForURL('https://dev.roost.ai/admin/app/audit-logs');
  const auditLogEntry = page.locator('text="Role assignment: bhhavya.sureka -> Admin"'); // Replace with actual log entry selector
  await expect(auditLogEntry).toBeVisible();
  console.log('Verified that the audit logs correctly captured the role assignment action.');
});