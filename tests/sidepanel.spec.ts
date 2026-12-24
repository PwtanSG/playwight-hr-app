import { test, expect, type Page } from "@playwright/test";
import { login, logout } from "./helpers/auth";

const baseUrl = "https://opensource-demo.orangehrmlive.com/web/index.php";

const menuCases = [
  { menu: "Admin", path: "/admin/viewSystemUsers", heading: "System Users" },
  { menu: "PIM", path: "/pim/viewEmployeeList", heading: "Employee Information" },
  { menu: "Leave", path: "/leave/viewLeaveList", heading: "Leave List" },
  { menu: "Recruitment", path: "/recruitment/viewCandidates", heading: "Candidates" },
];

test.describe("OrangeHRM side panel", () => {
  test.describe.configure({ mode: "serial", retries: 0 });

  let page: Page | undefined;
  let signedIn = false;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await login(page);
    signedIn = true;
  });

  for (const { menu, path, heading } of menuCases) {
    test(`${menu} opens ${heading}`, async () => {
      if (!page) {
        throw new Error("The shared browser page was not initialized.");
      }

      await page
        .getByRole("navigation", { name: "Sidepanel" })
        .getByRole("link", { name: menu, exact: true })
        .click();

      await expect(page).toHaveURL(`${baseUrl}${path}`);
      await expect(
        page.getByRole("heading", { name: heading, exact: true }),
      ).toBeVisible();

      await page.waitForTimeout(2000); // Pause to observe the destination
    });
  }

  test.afterAll(async () => {
    try {
      if (page && signedIn) {
        await logout(page);
      }
    } finally {
      await page?.close();
    }
  });
});