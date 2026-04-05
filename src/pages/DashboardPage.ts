import { Page, Locator } from '@playwright/test';
import { BasePage } from './LoginPage';

/**
 * Orange HRM Dashboard Page Object
 * Manages interactions with Orange HRM main dashboard after login
 */
export class DashboardPage extends BasePage {
  private readonly lcDashboardHeader: Locator = this.page.locator('h6:has-text("Dashboard")');
  private readonly lcUserDropdown: Locator = this.page.locator('img[alt="profile picture"]');
  private readonly lcLogoutButton: Locator = this.page.locator('a:has-text("Logout")');
  private readonly lcMainMenu: Locator = this.page.locator('nav[class*="sidebar"]');
  
  // Menu items
  private readonly lcAdminMenu: Locator = this.page.locator('a span:has-text("Admin")').first();
  private readonly lcPIMMenu: Locator = this.page.locator('a span:has-text("PIM")').first();
  private readonly lcLeaveMenu: Locator = this.page.locator('a span:has-text("Leave")').first();
  private readonly lcTimeMenu: Locator = this.page.locator('a span:has-text("Time")').first();
  private readonly lcRecruitmentMenu: Locator = this.page.locator('a span:has-text("Recruitment")').first();
  private readonly lcMyInfoMenu: Locator = this.page.locator('a span:has-text("My Info")').first();
  private readonly lcPerformanceMenu: Locator = this.page.locator('a span:has-text("Performance")').first();

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to dashboard
   */
  public async navigateToDashboard(): Promise<void> {
    await this.navigateTo('/web/index.php/dashboard/index');
    await this.waitForPageLoad();
  }

  /**
   * Verify dashboard is loaded
   */
  public async isDashboardLoaded(): Promise<boolean> {
    return this.isElementVisible(this.lcDashboardHeader);
  }

  /**
   * Get dashboard title
   */
  public async getDashboardTitle(): Promise<string> {
    const title = await this.lcDashboardHeader.textContent();
    return title?.trim() || '';
  }

  /**
   * Click on Admin menu
   */
  public async clickAdminMenu(): Promise<void> {
    await this.lcAdminMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on PIM menu
   */
  public async clickPIMMenu(): Promise<void> {
    await this.lcPIMMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on Leave menu
   */
  public async clickLeaveMenu(): Promise<void> {
    await this.lcLeaveMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on Time menu
   */
  public async clickTimeMenu(): Promise<void> {
    await this.lcTimeMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on Recruitment menu
   */
  public async clickRecruitmentMenu(): Promise<void> {
    await this.lcRecruitmentMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on My Info menu
   */
  public async clickMyInfoMenu(): Promise<void> {
    await this.lcMyInfoMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Click on Performance menu
   */
  public async clickPerformanceMenu(): Promise<void> {
    await this.lcPerformanceMenu.click();
    await this.waitForPageLoad();
  }

  /**
   * Open user dropdown menu
   */
  public async openUserDropdown(): Promise<void> {
    await this.lcUserDropdown.click();
    await this.page.waitForTimeout(500); // Wait for dropdown to appear
  }

  /**
   * Logout from application
   */
  public async logout(): Promise<void> {
    await this.openUserDropdown();
    await this.lcLogoutButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Verify main menu is visible
   */
  public async isMainMenuVisible(): Promise<boolean> {
    return this.isElementVisible(this.lcMainMenu);
  }

  /**
   * Check if user dropdown is visible
   */
  public async isUserDropdownVisible(): Promise<boolean> {
    return this.isElementVisible(this.lcUserDropdown);
  }
}
