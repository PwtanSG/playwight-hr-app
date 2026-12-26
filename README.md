# OrangeHRM – Playwright Test Automation

This project demonstrates automated end-to-end (E2E) testing of the [OrangeHRM public demo application](https://opensource-demo.orangehrmlive.com/) using Playwright and TypeScript.

The project covers login validation, side panel navigation and logout functionality, with automated test execution through GitHub Actions.

## 1. Test Coverage

- Data-driven login testing
- Positive and negative test scenarios
- Side panel navigation testing
- Logout functionality
- UI validation and assertions
- HTML test reporting
- Continuous Integration (CI) using GitHub Actions

## 2. Test Cases

### 2.1 Login Tests

The data-driven Playwright spec at `tests/login.spec.ts` validates the login functionality. Each row in the `loginCases` array creates a separate test.

| Test ID | Scenario           | Username | Password         | Expected Result                   |
| ------- | ------------------ | -------- | ---------------- | --------------------------------- |
| LG-01   | Valid credentials  | `Admin`  | `admin123`       | Redirects to `/dashboard/index`.  |
| LG-02   | Incorrect password | `Admin`  | `wrong-password` | Displays **Invalid credentials**. |
| LG-03   | Blank username     | Empty    | `admin123`       | Displays **Required**.            |
| LG-04   | Blank password     | `Admin`  | Empty            | Displays **Required**.            |

The credentials provided are for the OrangeHRM public demo.

### 2.2 Side Panel Navigation Tests

Verify that an authenticated user can navigate to the respective modules through the left navigation panel.

| Test ID | Scenario                | Menu Item   | Expected Result                |
| ------- | ----------------------- | ----------- | ------------------------------ |
| SP-01   | Navigate to Admin       | Admin       | Admin page is displayed.       |
| SP-02   | Navigate to PIM         | PIM         | PIM page is displayed.         |
| SP-03   | Navigate to Leave       | Leave       | Leave page is displayed.       |
| SP-04   | Navigate to Time        | Time        | Time page is displayed.        |
| SP-05   | Navigate to Recruitment | Recruitment | Recruitment page is displayed. |

The navigation test uses a single authenticated session. Each navigation step is recorded in the Playwright HTML report using `test.step()`.

### 2.3 Logout Tests

Verify that an authenticated user can successfully log out of the application.

| Test ID | Scenario          | Test Action                                       | Expected Result              |
| ------- | ----------------- | ------------------------------------------------- | ---------------------------- |
| LO-01   | Successful logout | Open the user profile dropdown and select Logout. | Redirects to the login page. |

### 2.4 Side Panel Test Execution Flow

1. Log in using valid credentials.
2. Navigate to Admin.
3. Navigate to PIM.
4. Navigate to Leave.
5. Navigate to Time.
6. Navigate to Recruitment.
7. Log out after completing all navigation checks.
8. Verify that the login page is displayed.

Each navigation step is validated before proceeding to the next menu item.

## 3. Prerequisites

- Node.js (LTS)
- npm
- Git

Install the project dependencies:

```powershell
npm ci
```

Install the Playwright browsers:

```powershell
npx playwright install
```

## 4. Run Tests Locally

Open PowerShell in the project root, where `package.json` and `playwright.config.ts` are located.

### 4.1 Run All Tests

```powershell
npx playwright test
```

### 4.2 Run All Tests in Google Chrome

```powershell
npx playwright test --project="Google Chrome" --headed --workers=1
```

### 4.3 Run All Tests in Headed Mode

Run the tests sequentially in a visible Google Chrome browser:

```powershell
npx playwright test --project="Google Chrome" --headed --workers=1
```

### 4.4 Run Login Tests Only

```powershell
npx playwright test login.spec.ts --project="Google Chrome" --headed --workers=1
```

### 4.5 List Available Tests

```powershell
npx playwright test --list
```

## 5. Test Reporting

Open the Playwright HTML test report:

```powershell
npx playwright show-report
```

The report provides:

- Passed and failed test results
- Individual test execution steps
- Test execution duration
- Assertion failures and error details
- Screenshots and traces, when configured

## 6. GitHub Actions – Continuous Integration (CI)

GitHub Actions is configured to automatically execute Playwright tests in a CI environment.

The workflow configuration is located at:

`.github/workflows/playwright.yml`

### 6.1 Workflow Triggers

| Trigger      | Description                                             |
| ------------ | ------------------------------------------------------- |
| Push         | Code is pushed to the `master` branch.                  |
| Pull Request | A pull request targets the `master` branch.             |
| Manual       | The workflow is manually triggered from GitHub Actions. |

### 6.2 CI Workflow

1. Check out the repository.
2. Set up Node.js.
3. Install project dependencies.
4. Install Playwright browsers and system dependencies.
5. Execute Playwright tests.
6. Upload the HTML test report as a GitHub Actions artifact.

### 6.3 Run the Workflow Manually

1. Open the GitHub repository.
2. Navigate to the **Actions** tab.
3. Select **Playwright Tests**.
4. Click **Run workflow**.
5. Select the `master` branch.
6. Click **Run workflow** to start execution.

### 6.4 View CI Test Results

1. Navigate to the **Actions** tab.
2. Select a workflow execution.
3. Review the test execution status and logs.
4. Download `playwright-report` from the **Artifacts** section.
5. Extract the downloaded ZIP file.
6. Open `index.html` to view the test report.

The uploaded test report is retained for 30 days.

## 7. Technologies Used

| Technology               | Purpose                    |
| ------------------------ | -------------------------- |
| Playwright               | End-to-end test automation |
| TypeScript               | Test script development    |
| Node.js                  | JavaScript runtime         |
| npm                      | Dependency management      |
| Git                      | Version control            |
| GitHub                   | Source code repository     |
| GitHub Actions           | Continuous Integration     |
| Playwright HTML Reporter | Test execution reporting   |

## 8. Test Automation Techniques

- Data-driven testing
- Reusable authentication helper functions
- Positive and negative testing
- Locator-based element interaction
- Automated assertions
- Sequential test execution
- Test step reporting using `test.step()`
- Automated CI test execution

## 9. Application Under Test

**Application:** OrangeHRM Public Demo

**URL:** [https://opensource-demo.orangehrmlive.com/](https://opensource-demo.orangehrmlive.com/)

This project is developed for learning, practising and demonstrating automated software testing using Playwright.

## 9. Video recording
[![Watch the OrangeHRM Playwright demo](./docs/orangehr.png)](https://youtu.be/6JaEa_TPJDw)
