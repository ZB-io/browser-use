import { test, expect } from '@playwright/test';

test('Verify User Permissions and Access Management', async ({ page }) => {
  // Step 1: Navigate to the initial page
  await page.goto('https://dev.roost.ai/gptCLIForm');
  await expect(page).toHaveURL('https://dev.roost.ai/gptCLIForm');

  // Step 2: Navigate to the user management section from the dashboard
  try {
    const userManagementLink = page.locator("//a[@href='/gptCLIForm' and contains(@class, 'nav-link')]");
    await userManagementLink.click();
    console.log('Navigated to User Management section.');
  } catch (error) {
    console.error('Error navigating to User Management section:', error);
    throw error;
  }

  // Step 3: Select a user to modify permissions
  try {
    const userRow = page.locator('tr:has-text("Sample User")'); // Adjust based on actual user identifier
    await userRow.click();
    console.log('Selected user for permission modification.');
  } catch (error) {
    console.error('Error selecting user:', error);
    throw error;
  }

  // Step 4: Adjust the user's access level using the available options
  try {
    const accessLevelDropdown = page.locator('select#access-level'); // Adjust based on actual selector
    await accessLevelDropdown.selectOption('new-access-level'); // Replace with actual value
    console.log('Adjusted user access level.');
  } catch (error) {
    console.error('Error adjusting access level:', error);
    throw error;
  }

  // Step 5: Save the updated permissions
  try {
    const saveButton = page.locator('button:has-text("Save")');
    await saveButton.click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    console.log('Saved updated permissions.');
  } catch (error) {
    console.error('Error saving updated permissions:', error);
    throw error;
  }

  // Step 6: Verify the user's access level changes on their next login
  try {
    const userSessionVerificationAPI = 'https://api.example.com/verify-session'; // Replace with actual API endpoint
    const response = await page.request.get(userSessionVerificationAPI, { headers: { 'Authorization': 'Bearer valid-token' } });
    const responseData = await response.json();
    expect(responseData.accessLevel).toBe('new-access-level'); // Adjust based on actual expected response
    console.log('Verified user access level changes.');
  } catch (error) {
    console.error('Error verifying user access level changes:', error);
    throw error;
  }

  // Step 7: Attempt restricted actions to confirm access level enforcement
  try {
    const restrictedActionButton = page.locator('button:has-text("Restricted Action")'); // Adjust based on actual selector
    await restrictedActionButton.click();
    const errorMessage = page.locator('.error-message'); // Adjust based on actual error message selector
    await expect(errorMessage).toContainText('Access Denied');
    console.log('Confirmed access level enforcement.');
  } catch (error) {
    console.error('Error attempting restricted actions:', error);
    throw error;
  }

  // Step 8: Review audit logs for permission changes
  try {
    const auditLogAPI = 'https://api.example.com/audit-logs'; // Replace with actual API endpoint
    const response = await page.request.get(auditLogAPI, { headers: { 'Authorization': 'Bearer valid-token' } });
    const logs = await response.json();
    const logEntry = logs.find(log => log.action === 'Permission Change' && log.user === 'Sample User');
    expect(logEntry).not.toBeUndefined();
    console.log('Reviewed audit logs for permission changes.');
  } catch (error) {
    console.error('Error reviewing audit logs:', error);
    throw error;
  }
});