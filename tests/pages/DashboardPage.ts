import { Page, expect } from "@playwright/test";

/**
 * Page Object Model for the Pmtool Dashboard Page
 * Contains all locators and methods for interacting with the dashboard page
 */
export class DashboardPage {
  private page: Page;

  // Locators using CSS selectors
  private readonly welcomePageHeader = "h3#welcome-page-header";
  private readonly notificationBellIcon = "i.fa.fa-bell-o";
  private readonly userDropdown = "li#user_dropdown";
  private readonly userDropdownToggle = "li#user_dropdown > a.dropdown-toggle";
  private readonly logoutButton = "li#logout > a";

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify that the dashboard page is loaded after successful login
   * Checks for welcome page header and notification bell icon
   */
  async verifyDashboardIsOpened(): Promise<void> {
    await expect(this.page.locator(this.welcomePageHeader)).toBeVisible();
    await expect(this.page.locator(this.notificationBellIcon)).toBeVisible();
  }

  /**
   * Click on the user profile dropdown button
   * This opens the profile menu with logout option
   */
  async clickProfileButton(): Promise<void> {
    await this.page.locator(this.userDropdownToggle).click();
  }

  /**
   * Verify that the profile menu is opened and logout button is visible
   */
  async verifyProfileMenuIsOpened(): Promise<void> {
    await expect(this.page.locator(this.userDropdown)).toHaveClass(/open/);
    await expect(this.page.locator(this.logoutButton)).toBeVisible();
  }

  /**
   * Click the logout (logoff) button
   */
  async clickLogoutButton(): Promise<void> {
    await this.page.locator(this.logoutButton).click();
  }

  /**
   * Perform complete logout action
   * Opens profile menu and clicks logout
   */
  async logout(): Promise<void> {
    await this.clickProfileButton();
    await this.verifyProfileMenuIsOpened();
    await this.clickLogoutButton();
  }
}
