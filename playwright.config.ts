import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * Playwright Configuration with Multi-Environment Support
 * 
 * Supports: QA, Staging, Production environments
 * Use TEST_ENV environment variable to switch: TEST_ENV=qa|staging|prod
 */

const testEnv: string = process.env.TEST_ENV || 'qa';

interface EnvironmentConfig {
  baseURL: string;
  apiBaseURL: string;
  timeout: number;
}

const environmentConfigs: Record<string, EnvironmentConfig> = {
  qa: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    apiBaseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/api',
    timeout: 30000,
  },
  staging: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    apiBaseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/api',
    timeout: 30000,
  },
  prod: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    apiBaseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/api',
    timeout: 45000,
  },
};

const currentEnvConfig: EnvironmentConfig = environmentConfigs[testEnv] || environmentConfigs.qa;

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
    ['allure-playwright'],
  ],
  /* Shared settings for all the projects */
  use: {
    /* Base URL to use in actions like `await page.goto('/')` */
    baseURL: currentEnvConfig.baseURL,
    /* Collect trace always for complete execution details */
    trace: 'on',
    /* Capture screenshots for all tests */
    screenshot: 'on',
    /* Capture video for all tests */
    video: 'on',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    /* Test against mobile viewports */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: 'npm run dev',
    url: currentEnvConfig.baseURL,
    reuseExistingServer: !process.env.CI,
  },

  /* Global timeout for each test */
  timeout: currentEnvConfig.timeout,
  /* Max time allowed for the entire test run */
  expect: {
    timeout: 5000,
  },
});

/**
 * Export environment-specific configuration for use in fixtures and utilities
 */
export {
  testEnv,
  currentEnvConfig,
  environmentConfigs,
};
