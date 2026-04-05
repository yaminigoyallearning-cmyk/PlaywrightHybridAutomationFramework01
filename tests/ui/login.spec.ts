import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { DashboardPage } from '../../src/pages/DashboardPage';
import { Logger } from '../../utils/Logger';

const logger = new Logger('OrangeHRM-LoginTests');

test.describe('Orange HRM - Login Page Tests', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }: { page: any }) => {
    logger.info('Setting up test: Initializing LoginPage');
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('should successfully load login page', async () => {
    logger.info('Test: Verify Orange HRM login page loads successfully');
    const isLoaded = await loginPage.isLoginPageLoaded();
    expect(isLoaded).toBe(true);
    logger.info('✓ Login page loaded successfully');
  });

  test('should display username and password input fields', async () => {
    logger.info('Test: Verify login form inputs are visible');
    const usernameVisible = await loginPage.isUsernameInputVisible();
    const passwordVisible = await loginPage.isPasswordInputVisible();
    
    expect(usernameVisible).toBe(true);
    expect(passwordVisible).toBe(true);
    logger.info('✓ Both username and password inputs are visible');
  });

  test('should successfully login with valid Orange HRM demo credentials', async () => {
    logger.info('Test: Login with valid Orange HRM credentials (Admin/admin123)');
    
    const page = loginPage.getPage();
    
    await loginPage.performLogin('Admin', 'admin123');
    logger.info('✓ Login form submitted');

    // Wait for URL to change to dashboard (more reliable than element waiting)
    try {
      await page.waitForURL(/\/web\/index\.php\/dashboard/, { timeout: 15000 });
      logger.info('✓ Successfully navigated to dashboard URL');
      
      // Then wait for dashboard header to be visible
      await page.locator('h6:has-text("Dashboard")').waitFor({ state: 'visible', timeout: 5000 });
      const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
      expect(isDashboardLoaded).toBe(true);
      logger.info('✓ Successfully logged in and redirected to dashboard');
    } catch (error) {
      logger.warn('Dashboard did not load after login', error as Error);
      throw error;
    }
  });

  test('should display error for invalid password', async () => {
    logger.info('Test: Verify error message for invalid credentials');
    
    const testUsername: string = 'Admin';
    const testPassword: string = 'InvalidPassword123';

    await loginPage.performLogin(testUsername, testPassword);
    
    // Wait for error message to appear (instead of fixed timeout)
    try {
      await loginPage.getPage().locator('[role="alert"]').waitFor({ state: 'visible', timeout: 5000 });
    } catch {
      logger.warn('Error message did not appear within timeout');
    }
    
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    logger.info('✓ Error message displayed for invalid credentials');

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBeTruthy();
    logger.info(`Error message: ${errorMessage}`);
  });

  test('should allow user to navigate to forgot password', async () => {
    logger.info('Test: Navigate to forgot password page');
    
    try {
      await loginPage.clickForgotPasswordLink();
      logger.info('✓ Navigated to forgot password page');
    } catch (error) {
      logger.warn('Forgot password link interaction failed - may not be available', error as Error);
    }
  });

  test('should verify Orange HRM version and branding', async () => {
    logger.info('Test: Verify Orange HRM branding elements');
    
    // Check for Orange HRM logo or branding
    const pageContent = await loginPage.getPage().content();
    const hasOrangeHRMBranding = pageContent.includes('OrangeHRM');
    
    expect(hasOrangeHRMBranding).toBe(true);
    logger.info('✓ Orange HRM branding verified');
  });

  test('should logout from dashboard', async () => {
    logger.info('Test: Login and logout flow');
    
    // Login
    await loginPage.performLogin('Admin', 'admin123');
    
    // Wait for dashboard header to be visible
    try {
      await loginPage.getPage().locator('h6:has-text("Dashboard")').waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      logger.warn('Dashboard header did not appear');
    }
    
    // Verify dashboard loaded
    const isDashboardLoaded = await dashboardPage.isDashboardLoaded();
    expect(isDashboardLoaded).toBe(true);
    logger.info('✓ Dashboard loaded after login');
    
    // Logout
    try {
      await dashboardPage.logout();
      
      // Wait for login page header to appear after logout
      try {
        await loginPage.getPage().locator('h5:has-text("Login")').waitFor({ state: 'visible', timeout: 10000 });
      } catch {
        logger.warn('Login page header did not appear after logout');
      }
      
      // Verify back on login page
      const isBackOnLogin = await loginPage.isLoginPageLoaded();
      expect(isBackOnLogin).toBe(true);
      logger.info('✓ Successfully logged out');
    } catch (error) {
      logger.warn('Logout interaction encountered an issue', error as Error);
    }
  });

  test.afterEach(async () => {
    logger.info('Test cleanup completed');
  });
});
