import { Page, Locator } from '@playwright/test';

/**
 * Base Page Object
 * Provides common properties and methods for all page objects
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Get the Playwright page object (for advanced usage)
   */
  public getPage(): Page {
    return this.page;
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  public async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for page to load
   */
  public async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take a screenshot
   * @param name - Screenshot name
   */
  public async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Get page title
   */
  public async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Check if element is visible
   * @param locator - The element locator
   */
  public async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      return await locator.isVisible();
    } catch {
      return false;
    }
  }
}

/**
 * Orange HRM Login Page Object
 * Manages interactions with Orange HRM login page
 * Demo URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
 */
export class LoginPage extends BasePage {
  // Private locators - follow naming convention with 'lc' prefix
  // Orange HRM specific selectors
  private readonly lcUsernameInput: Locator = this.page.locator('input[name="username"]');
  private readonly lcPasswordInput: Locator = this.page.locator('input[name="password"]');
  private readonly lcLoginButton: Locator = this.page.locator('button[type="submit"]');
  private readonly lcErrorMessage: Locator = this.page.locator('[role="alert"]');
  private readonly lcForgotPasswordLink: Locator = this.page.locator('p:has-text("Forgot your password?")');
  private readonly lcLoginHeader: Locator = this.page.locator('h5:has-text("Login")');

  /**
   * Navigate to login page
   */
  public async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('/web/index.php/auth/login');
    await this.waitForPageLoad();
  }

  /**
   * Enter username
   * @param username - Username to enter (default: Admin)
   */
  public async enterUsername(username: string): Promise<void> {
    await this.lcUsernameInput.fill(username);
  }

  /**
   * Enter password
   * @param password - Password to enter (default: admin123)
   */
  public async enterPassword(password: string): Promise<void> {
    await this.lcPasswordInput.fill(password);
  }

  /**
   * Click login button
   */
  public async clickLoginButton(): Promise<void> {
    // Use Promise.all to click and wait for navigation simultaneously
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {
        // Navigation might not occur if page stays the same (e.g., error)
      }),
      this.lcLoginButton.click(),
    ]);
    // Ensure page is fully loaded after navigation
    await this.page.waitForLoadState('domcontentloaded').catch(() => {
      // Page might already be loaded
    });
  }

  /**
   * Perform login with username and password
   * @param username - User username
   * @param password - User password
   */
  public async performLogin(username: string, password: string): Promise<void> {
    await this.lcUsernameInput.fill(username);
    await this.lcPasswordInput.fill(password);
    await this.clickLoginButton();
  }

  /**
   * Get error message text
   */
  public async getErrorMessage(): Promise<string> {
    return await this.lcErrorMessage.textContent() || '';
  }

  /**
   * Check if error message is visible
   */
  public async isErrorMessageVisible(): Promise<boolean> {
    return this.isElementVisible(this.lcErrorMessage);
  }

  /**
   * Click forgot password link
   */
  public async clickForgotPasswordLink(): Promise<void> {
    await this.lcForgotPasswordLink.click();
  }

  /**
   * Verify login page is loaded
   */
  public async isLoginPageLoaded(): Promise<boolean> {
    return this.isElementVisible(this.lcLoginHeader);
  }

  /**
   * Verify username input is visible
   */
  public async isUsernameInputVisible(): Promise<boolean> {
    return this.isElementVisible(this.lcUsernameInput);
  }

  /**
   * Verify password input is visible
   */
  public async isPasswordInputVisible(): Promise<boolean> {
    return this.isElementVisible(this.lcPasswordInput);
  }
}
