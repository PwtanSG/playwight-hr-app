import { test, expect } from "@playwright/test";
import { logout } from "./helpers/auth";
import { LoginPage } from "./pages/loginpage";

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
  // {
  //   name: "blank username and password",
  //   username: "",
  //   password: "",
  //   expected: "required",
  // },
] as const;

test.describe("OrangeHRM login", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.heading).toBeVisible();
  });

  for (const loginCase of loginCases) {
    test(loginCase.name, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.login(loginCase.username, loginCase.password);

      switch (loginCase.expected) {
        case "dashboard":
          await expect(page).toHaveURL(/\/dashboard\/index$/);
          await logout(page);
          break;

        case "invalid credentials":
          await expect(loginPage.invalidCredentialsMessage).toBeVisible();
          await expect(page).toHaveURL(loginUrl);
          break;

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
    });
  }
});