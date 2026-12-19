# Login Tests

The data-driven Playwright spec at `tests/login.spec.ts` checks the [OrangeHRM public demo login](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login). Each row in the `loginCases` array creates a separate test. Every test opens the login page, fills in the username and password, clicks **Login**, and checks the expected result.

## Test cases

| Scenario | Username | Password | Expected result |
| --- | --- | --- | --- |
| Valid username and password | `Admin` | `admin123` | Redirects to `/dashboard/index`. |
| Incorrect password | `Admin` | `wrong-password` | Shows **Invalid credentials** and returns to the login page. |
| Blank username | Empty | `admin123` | Shows **Required** and stays on the login page. |
| Blank password | `Admin` | Empty | Shows **Required** and stays on the login page. |

The credentials in this table are for the public demo.

## Run the tests

Open PowerShell in the project root, where `package.json` and `playwright.config.ts` are located. 

Run all four login cases in Chromium:
To watch the login actions in a visible browser, run:

```powershell
npx playwright test login.spec.ts --project="Google Chrome" --headed --workers=1
```

