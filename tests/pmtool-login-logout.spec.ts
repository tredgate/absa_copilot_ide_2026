import { test, expect } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

/**
 * Test Suite: Pmtool Login and Logout
 *
 * This test suite validates the login and logout functionality of the Pmtool application
 * using Page Object Model pattern and environment variables for test data.
 */
test.describe("Pmtool Login and Logout", () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  // Test data from environment variables
  const pmtoolUrl = process.env.PMTOOL_URL || "https://tredgate.com/pmtool";
  const username = process.env.PMTOOL_USERNAME || "absa_ai";
  const password = process.env.PMTOOL_PASSWORD || "Absa2025#";

  test.beforeEach(async ({ page }) => {
    // Initialize Page Objects
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test("Should login and logout", async ({ page }) => {
    // Step 1: Open Pmtool
    await loginPage.open(pmtoolUrl);

    // Expected: Pmtool is opened, Login title is visible
    await loginPage.verifyLoginPageIsOpened();

    // Step 2: Fill login form inputs
    await loginPage.fillLoginForm(username, password);

    // Expected: Username and password are filled with correct credentials
    await loginPage.verifyLoginFormIsFilled(username, password);

    // Step 3: Click Login
    await loginPage.clickLoginButton();

    // Expected: Login is successful, Welcome page header and notification icon (bell) are displayed
    await dashboardPage.verifyDashboardIsOpened();

    // Step 4: Click profile button with user name
    await dashboardPage.clickProfileButton();

    // Expected: Profile menu box is opened, logout button is visible
    await dashboardPage.verifyProfileMenuIsOpened();

    // Step 5: Click Logoff button
    await dashboardPage.clickLogoutButton();

    // Expected: Logout is successful, Login Page is displayed
    await loginPage.verifyLoginPageIsOpened();
  });
});
