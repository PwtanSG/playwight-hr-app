import { test, expect } from "@playwright/test";

// Set a slow motion delay of 700 milliseconds for each action to make the test execution more observable
test.use({
  launchOptions: {
    slowMo: 700,
  },
});

const loginUrl =
  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

const loginCases = [
  {
    name: "valid username and password",
    username: "Admin",
    password: "admin123",
    expected: "dashboard",
  },
  {
    name: "incorrect password",
    username: "Admin",
    password: "wrong-password",
    expected: "invalid credentials",
  },
  {
    name: "blank username",
    username: "",
    password: "admin123",
    expected: "required",
  },
  {
    name: "blank password",
    username: "Admin",
    password: "",
    expected: "required",
  },
  {
    name: "blank username and password",
    username: "",
    password: "",
    expected: "required",
  },
] as const;

test.describe("OrangeHRM login", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl);
  });

  for (const loginCase of loginCases) {
    test(loginCase.name, async ({ page }) => {
      await page
        .getByPlaceholder("Username", { exact: true })
        .fill(loginCase.username);
      await page
        .getByPlaceholder("Password", { exact: true })
        .fill(loginCase.password);
      await page.getByRole("button", { name: "Login", exact: true }).click();

      switch (loginCase.expected) {
        case "dashboard":
          await expect(page).toHaveURL(/\/dashboard\/index$/);
          break;

        case "invalid credentials":
          await expect(
            page.getByText("Invalid credentials", { exact: true }),
          ).toBeVisible();
          await expect(page).toHaveURL(loginUrl);
          break;

        // case "required":
        //   await expect(page).toHaveURL(loginUrl);
        //   await expect(
        //     page.getByText("Required", { exact: true }),
        //   ).toBeVisible();
        //   break;

        case "required": {
          const expectedCount = [loginCase.username, loginCase.password].filter(
            (value) => value === "",
          ).length;

          const requiredMessages = page
            .getByText("Required", { exact: true })
            .filter({ visible: true });

          await expect(page).toHaveURL(loginUrl);
          await expect(requiredMessages).toHaveCount(expectedCount);
          break;
        }
      }
      // Add a delay of 2 seconds after each test case to observe the results
      await page.waitForTimeout(2000);
    });
  }
});
