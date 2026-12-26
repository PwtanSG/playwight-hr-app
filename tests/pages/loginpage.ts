import type { Page } from "@playwright/test"; // Import the Page type from Playwright for type annotations

const loginUrl =
  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

export class LoginPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(loginUrl, { waitUntil: "domcontentloaded" });
  }

  // getters for the elements on the login page,  Playwright locator with the name "Login"
  get heading() {
    return this.page.getByRole("heading", { name: "Login", exact: true });
  }

  get invalidCredentialsMessage() {
    return this.page.getByText("Invalid credentials", { exact: true });
  }

  async login(username: string, password: string) {
    await this.page
      .getByPlaceholder("Username", { exact: true })
      .fill(username);
    await this.page
      .getByPlaceholder("Password", { exact: true })
      .fill(password);
    await this.page.getByRole("button", { name: "Login", exact: true }).click();
  }
}
