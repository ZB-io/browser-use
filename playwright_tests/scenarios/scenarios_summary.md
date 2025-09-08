# Generated Test Scenarios Summary

## Overview

- **Total Scenarios**: 3
- **Application Base URL**: https://dev.roost.ai
- **Generated On**: 2025-09-08 12:26:20

## Scenarios

### 1. Verify Login with Google OAuth
_Tests the Google OAuth login functionality to ensure users can authenticate and access the application._

**Complexity**: high | **Priority**: high | **Risk Level**: high
**Tags**: accessibility, api-integration, authentication, auto-generated, error-handling, form-submission, network-resilience, performance, ui-test
**Est. Execution Time**: 35 seconds | **Flakiness Potential**: high

**Type**: authentication
**Pages Involved:**
- https://dev.roost.ai/login
- https://dev.roost.ai

#### Steps:
- Navigate to https://dev.roost.ai/login.
- Verify the presence of the Google OAuth login button.
- Click on the Google OAuth login button.
- Redirect to the Google authentication page.
- Enter valid Google account credentials and submit.
- Verify redirection back to the application dashboard at https://dev.roost.ai.
- Check if the user is successfully logged in and the dashboard is displayed.

#### Selectors Used:
- **Type**: a, **Text**: '', **Selector**: `//a[@href='https://accounts.google.com/o/oauth2/v2/auth?scope=email%20profile%20openid&openid.realm&include_granted_scopes=true&response_type=token&client_id=985988082020-h5fipp07abkqn9qer08dtc6ve33dan9i.apps.googleusercontent.com&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'google')]`, **Action**: click

#### Expected Results:
- User is redirected to the Google authentication page.
- Valid credentials allow user to log in successfully.
- User is redirected back to the application dashboard at https://dev.roost.ai.
- Dashboard displays user-specific information.

---

### 2. Verify Login with GitHub OAuth
_Tests the GitHub OAuth login functionality to ensure users can authenticate using their GitHub account._

**Complexity**: high | **Priority**: high | **Risk Level**: high
**Tags**: accessibility, api-integration, authentication, auto-generated, error-handling, form-submission, network-resilience, performance, ui-test
**Est. Execution Time**: 35 seconds | **Flakiness Potential**: high

**Type**: authentication
**Pages Involved:**
- https://dev.roost.ai/login
- https://dev.roost.ai

#### Steps:
- Navigate to https://dev.roost.ai/login.
- Verify the presence of the GitHub OAuth login button.
- Click on the GitHub OAuth login button.
- Redirect to the GitHub authentication page.
- Enter valid GitHub account credentials and submit.
- Verify redirection back to the application dashboard at https://dev.roost.ai.
- Check if the user is successfully logged in and the dashboard is displayed.

#### Selectors Used:
- **Type**: a, **Text**: '', **Selector**: `//a[@href='https://github.com/login/oauth/authorize?scope=user%3Aemail&client_id=0fc11ea1f52d5e2a8dcf&redirect_uri=https%3A%2F%2Fdev.roost.ai%2Flogin' and contains(@class, 'git')]`, **Action**: click

#### Expected Results:
- User is redirected to the GitHub authentication page.
- Valid credentials allow user to log in successfully.
- User is redirected back to the application dashboard at https://dev.roost.ai.
- Dashboard displays user-specific information.

---

### 3. Verify Navigation to Documentation Page
_Tests the ability to navigate to the documentation page from the login page footer link._

**Complexity**: high | **Priority**: high | **Risk Level**: high
**Tags**: accessibility, api-integration, authentication, auto-generated, cross-browser, error-handling, navigation, performance, security, ui-test
**Est. Execution Time**: 25 seconds | **Flakiness Potential**: medium

**Type**: navigation
**Pages Involved:**
- https://dev.roost.ai/login
- https://docs.roost.ai

#### Steps:
- Navigate to https://dev.roost.ai/login.
- Verify the presence of the 'Documentation' link in the footer.
- Click on the 'Documentation' link.
- Redirect to the documentation page at https://docs.roost.ai.
- Verify the page title and content of the documentation page.

#### Selectors Used:
- **Type**: a, **Text**: 'Documentation', **Selector**: `//a[@href='https://docs.roost.ai' and contains(@class, 'footer-item')]`, **Action**: click

#### Expected Results:
- User is redirected to the documentation page.
- Documentation page loads successfully with the correct content.
- Footer link is functional and leads to the correct page.

---

