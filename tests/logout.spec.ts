import { test } from "@playwright/test";
import { login, logout } from "./helpers/Auth";

test.use({
  launchOptions: {
    slowMo: 700,
  },
});

test("user can log out", async ({ page }) => {
  await login(page);
  await logout(page);
});