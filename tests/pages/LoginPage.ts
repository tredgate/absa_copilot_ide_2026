import { Page, expect } from "@playwright/test";

/**
 * Page Object Model for the Pmtool Login Page
 * Contains all locators and methods for interacting with the login page
 */
export class LoginPage {
  private page: Page;

  // Locators using CSS selectors
  private readonly loginTitle = "h3.form-title";
  private readonly usernameInput = 'input[name="username"]';
  private readonly passwordInput = 'input[name="password"]';
  private readonly loginButton =
    'button[type="submit"].btn.btn-info.pull-right';

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the Pmtool login page
   * @param url - The URL of the Pmtool application
   */
  async open(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Verify that the login page is loaded and the login title is visible
   */
  async verifyLoginPageIsOpened(): Promise<void> {
    await expect(this.page.locator(this.loginTitle)).toBeVisible();
    await expect(this.page.locator(this.loginTitle)).toHaveText("Login");
  }

  /**
   * Fill the username field
   * @param username - The username to enter
   */
  async fillUsername(username: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(username);
  }

  /**
   * Fill the password field
   * @param password - The password to enter
   */
  async fillPassword(password: string): Promise<void> {
    await this.page.locator(this.passwordInput).fill(password);
  }

  /**
   * Fill the login form with username and password
   * @param username - The username to enter
   * @param password - The password to enter
   */
  async fillLoginForm(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
  }

  /**
   * Verify that username and password fields are filled
   */
  async verifyLoginFormIsFilled(
    username: string,
    password: string,
  ): Promise<void> {
    await expect(this.page.locator(this.usernameInput)).toHaveValue(username);
    await expect(this.page.locator(this.passwordInput)).toHaveValue(password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton(): Promise<void> {
    await this.page.locator(this.loginButton).click();
  }

  /**
   * Perform complete login action
   * @param username - The username to enter
   * @param password - The password to enter
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillLoginForm(username, password);
    await this.clickLoginButton();
  }
}
