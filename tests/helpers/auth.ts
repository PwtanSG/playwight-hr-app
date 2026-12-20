import { expect, type Page } from "@playwright/test";

const loginUrl =
  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

export async function login(page: Page): Promise<void> {
  await page.goto(loginUrl);
  await expect(page).toHaveURL(loginUrl);
  // Verify that the login page is rendered by checking for the presence of the "Login" heading
  await expect(
    page.getByRole("heading", { name: "Login", exact: true }),
  ).toBeVisible();

  await page.getByPlaceholder("Username", { exact: true }).fill("Admin");
  await page.getByPlaceholder("Password", { exact: true }).fill("admin123");
  await page.getByRole("button", { name: "Login", exact: true }).click();

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  // Add a delay of 2 seconds after each test case to observe the results
  await page.waitForTimeout(2000);
}

export async function logout(page: Page): Promise<void> {
  await page.locator(".oxd-userdropdown-tab").click();
    // click top right avatar then "Logout" menu
  await page
    .getByRole("menuitem", { name: "Logout", exact: true })
    .click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(
    page.getByRole("button", { name: "Login", exact: true }),
  ).toBeVisible();

  await page.waitForTimeout(2000);
}
