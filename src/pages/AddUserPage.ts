import { Page, Locator } from '@playwright/test';
import { BasePage } from './LoginPage';

/**
 * Orange HRM Add User Page Object
 * Manages interactions with the Add User (Create User) functionality in Admin section
 */
export class AddUserPage extends BasePage {
  // Header and navigation
  private readonly lcPageHeader: Locator = this.page.locator('h6:has-text("Add User")');
  private readonly lcAddButton: Locator = this.page.locator('button:has-text("Add")').first();
  
  // Form fields
  private readonly lcUserRoleDropdown: Locator = this.page.locator('[placeholder="Type for hints..."]').first();
  
  private readonly lcEmployeeNameInput: Locator = this.page.locator('input[placeholder="Type employee name or id"]');
  
  private readonly lcStatusDropdown: Locator = this.page.locator('[placeholder="Type for hints..."]').nth(1);
  
  private readonly lcUsernameInput: Locator = this.page.locator('input[placeholder="Username"]');
  private readonly lcPasswordInput: Locator = this.page.locator('input[type="password"]').first();
  private readonly lcConfirmPasswordInput: Locator = this.page.locator('input[type="password"]').nth(1);
  
  // Checkboxes
  private readonly lcPasswordToggle: Locator = this.page.locator('input[type="checkbox"]').first();
  
  // Buttons
  private readonly lcSaveButton: Locator = this.page.locator('button:has-text("Save")');
  private readonly lcCancelButton: Locator = this.page.locator('button:has-text("Cancel")');
  
  // Success/Error messages
  private readonly lcSuccessMessage: Locator = this.page.locator('[role="alert"]').filter({ hasText: 'Successfully' });
  private readonly lcErrorMessage: Locator = this.page.locator('[role="alert"]').filter({ hasText: 'Error' });
  
  // Password strength indicator
  private readonly lcPasswordStrength: Locator = this.page.locator('div:has-text("Password")').locator('..').locator('div[class*="strength"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to Add User page
   */
  public async navigateToAddUser(): Promise<void> {
    await this.navigateTo('/web/index.php/admin/saveSystemUser');
    await this.waitForPageLoad();
  }

  /**
   * Verify Add User page is loaded
   */
  public async isAddUserPageLoaded(): Promise<boolean> {
    try {
      return await this.isElementVisible(this.lcPageHeader);
    } catch {
      return false;
    }
  }

  /**
   * Navigate to Admin section and open Add User
   */
  public async navigateViaAdminMenu(): Promise<void> {
    await this.navigateTo('/web/index.php/admin/viewSystemUsers');
    await this.waitForPageLoad();
    await this.clickAddButton();
  }

  /**
   * Click Add button to create new user
   */
  public async clickAddButton(): Promise<void> {
    await this.lcAddButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Select user role from dropdown
   * @param role - The role to select (e.g., "Admin", "ESS", "Supervisor")
   */
  public async selectUserRole(role: string): Promise<void> {
    await this.lcUserRoleDropdown.click();
    await this.page.waitForTimeout(500);
    // Try more flexible selectors for dropdown options
    try {
      await this.page.locator(`text=${role}`).first().click();
    } catch {
      // Alternative: use contains selector
      await this.page.locator(`//*[contains(text(), '${role}')]`).first().click();
    }
  }

  /**
   * Search and select employee
   * @param employeeName - Employee name or ID to search
   */
  public async selectEmployee(employeeName: string): Promise<void> {
    await this.lcEmployeeNameInput.fill(employeeName);
    await this.page.waitForTimeout(1000); // Wait for search results
    try {
      await this.page.locator(`text=${employeeName}`).first().click();
    } catch {
      // Try alternative selector
      await this.page.locator(`//*[contains(text(), '${employeeName}')]`).first().click();
    }
  }

  /**
   * Select user status
   * @param status - Status to select (e.g., "Enabled", "Disabled")
   */
  public async selectUserStatus(status: string): Promise<void> {
    await this.lcStatusDropdown.click();
    await this.page.waitForTimeout(500);
    try {
      await this.page.locator(`text=${status}`).first().click();
    } catch {
      await this.page.locator(`//*[contains(text(), '${status}')]`).first().click();
    }
  }

  /**
   * Enter username
   * @param username - Username to set
   */
  public async enterUsername(username: string): Promise<void> {
    await this.lcUsernameInput.fill(username);
  }

  /**
   * Check if username is already used (error message)
   */
  public async isUsernameAlreadyUsed(): Promise<boolean> {
    try {
      const errorText = await this.page.locator('span:has-text("Already exists")').isVisible();
      return errorText;
    } catch {
      return false;
    }
  }

  /**
   * Toggle password field visibility (show password)
   */
  public async togglePasswordVisibility(): Promise<void> {
    await this.lcPasswordToggle.click();
  }

  /**
   * Enter password
   * @param password - Password to set
   */
  public async enterPassword(password: string): Promise<void> {
    await this.lcPasswordInput.fill(password);
  }

  /**
   * Enter confirm password
   * @param confirmPassword - Confirmation password
   */
  public async enterConfirmPassword(confirmPassword: string): Promise<void> {
    await this.lcConfirmPasswordInput.fill(confirmPassword);
  }

  /**
   * Set password (both password and confirm password fields)
   * @param password - Password to set
   */
  public async setPassword(password: string): Promise<void> {
    await this.enterPassword(password);
    await this.enterConfirmPassword(password);
  }

  /**
   * Get password strength indicator text
   */
  public async getPasswordStrength(): Promise<string> {
    try {
      return await this.lcPasswordStrength.textContent() || '';
    } catch {
      return '';
    }
  }

  /**
   * Create a complete new user with all required fields
   * @param role - User role
   * @param employee - Employee name or ID
   * @param status - User status
   * @param username - Username
   * @param password - Password
   */
  public async createUser(
    role: string,
    employee: string,
    status: string,
    username: string,
    password: string
  ): Promise<void> {
    await this.selectUserRole(role);
    await this.selectEmployee(employee);
    await this.selectUserStatus(status);
    await this.enterUsername(username);
    await this.setPassword(password);
    await this.saveUser();
  }

  /**
   * Click Save button to create user
   */
  public async saveUser(): Promise<void> {
    await this.lcSaveButton.click();
    await this.page.waitForTimeout(2000); // Wait for page navigation/message
  }

  /**
   * Click Cancel button
   */
  public async cancelUserCreation(): Promise<void> {
    await this.lcCancelButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Check if success message is displayed
   */
  public async isSuccessMessageDisplayed(): Promise<boolean> {
    try {
      return await this.lcSuccessMessage.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Check if error message is displayed
   */
  public async isErrorMessageDisplayed(): Promise<boolean> {
    try {
      return await this.lcErrorMessage.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get success message text
   */
  public async getSuccessMessage(): Promise<string> {
    return await this.lcSuccessMessage.textContent() || '';
  }

  /**
   * Get error message text
   */
  public async getErrorMessage(): Promise<string> {
    return await this.lcErrorMessage.textContent() || '';
  }

  /**
   * Verify all required fields are present on the form
   */
  public async areAllFormFieldsPresent(): Promise<boolean> {
    const roleVisible = await this.isElementVisible(this.lcUserRoleDropdown);
    const empVisible = await this.isElementVisible(this.lcEmployeeNameInput);
    const statusVisible = await this.isElementVisible(this.lcStatusDropdown);
    const usernameVisible = await this.isElementVisible(this.lcUsernameInput);
    const passwordVisible = await this.isElementVisible(this.lcPasswordInput);

    return roleVisible && empVisible && statusVisible && usernameVisible && passwordVisible;
  }

  /**
   * Check if Save button is enabled
   */
  public async isSaveButtonEnabled(): Promise<boolean> {
    return await this.lcSaveButton.isEnabled();
  }

  /**
   * Navigate to User Management list after creating user
   */
  public async navigateToUserList(): Promise<void> {
    await this.navigateTo('/web/index.php/admin/viewSystemUsers');
    await this.waitForPageLoad();
  }

  /**
   * Search for user in the user list
   * @param username - Username to search
   */
  public async searchUserInList(username: string): Promise<boolean> {
    const searchInput = this.page.locator('input[placeholder="Search"]').first();
    await searchInput.fill(username);
    await this.page.waitForTimeout(1000);
    
    try {
      return await this.page.locator(`text=${username}`).isVisible();
    } catch {
      return false;
    }
  }
}
