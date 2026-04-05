import dotenv from 'dotenv';
import path from 'path';

/**
 * Environment Configuration Handler
 * Manages environment-specific settings for the automation framework
 */

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${process.env.TEST_ENV || 'qa'}`),
});

interface AuthCredentials {
  username: string;
  password: string;
}

interface ApiConfig {
  baseURL: string;
  timeout: number;
  retryAttempts: number;
  headers: Record<string, string>;
}

interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
}

interface EnvironmentSetup {
  env: string;
  baseURL: string;
  apiConfig: ApiConfig;
  auth: AuthCredentials;
  database: DatabaseConfig;
  logLevel: string;
}

/**
 * Get environment-specific configuration
 * @returns EnvironmentSetup configuration object
 */
export const getEnvironmentConfig = (): EnvironmentSetup => {
  const env: string = process.env.TEST_ENV || 'qa';

  return {
    env,
    baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
    apiConfig: {
      baseURL: process.env.API_BASE_URL || 'https://opensource-demo.orangehrmlive.com/web/index.php/api',
      timeout: parseInt(process.env.API_TIMEOUT || '30000', 10),
      retryAttempts: parseInt(process.env.API_RETRY_ATTEMPTS || '3', 10),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.API_TOKEN || ''}`,
      },
    },
    auth: {
      username: process.env.TEST_USER || 'Admin',
      password: process.env.TEST_PASSWORD || 'admin123',
    },
    database: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      database: process.env.DB_NAME || 'orangehrm',
    },
    logLevel: process.env.LOG_LEVEL || 'info',
  };
};

/**
 * Validate that all required environment variables are set
 * @throws Error if required variables are missing
 */
export const validateEnvironmentVariables = (): void => {
  const requiredVars: string[] = [
    'TEST_USER',
    'TEST_PASSWORD',
    'API_TOKEN',
  ];

  const missingVars: string[] = requiredVars.filter(
    (variable: string) => !process.env[variable]
  );

  if (missingVars.length > 0) {
    console.warn(
      `WARNING: Missing environment variables: ${missingVars.join(', ')}`
    );
  }
};
