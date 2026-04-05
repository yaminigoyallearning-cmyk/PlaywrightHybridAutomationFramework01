# Playwright Hybrid Automation Framework - Coding Standards

## Overview
This document defines strict TypeScript coding standards and architectural principles for the Playwright Hybrid Automation Framework. All AI-generated code must adhere to these standards when creating new Page Objects, API Controllers, utilities, or tests.

---

## 1. TypeScript Standards

### 1.1 Type Safety - Strict Typing (NO `any` TYPE)

**Requirement**: Never use the `any` type. Use proper TypeScript typing.

```typescript
// ❌ FORBIDDEN
const getData = (response: any): any => {
  return response.data;
};

// ✅ CORRECT
interface ApiResponse<T> {
  status: number;
  data: T;
  headers: Record<string, string>;
}

const getData = <T>(response: ApiResponse<T>): T => {
  return response.data;
};
```

### 1.2 Access Modifiers - Mandatory

**Requirement**: ALL properties and methods MUST have explicit access modifiers: `public`, `private`, or `protected`.

```typescript
// ❌ FORBIDDEN
class LoginPage {
  email: string;
  password: string;
  
  login() {
    // ...
  }
}

// ✅ CORRECT
class LoginPage {
  private email: string = '';
  private password: string = '';
  
  public async login(email: string, password: string): Promise<void> {
    // ...
  }
  
  private async validateCredentials(): Promise<boolean> {
    // ...
  }
}
```

### 1.3 Return Types - Always Explicit

**Requirement**: ALL functions and methods MUST have explicit return types. No implicit `void` or `undefined`.

```typescript
// ❌ FORBIDDEN
export const getUserData = (userId: string) => {
  // ...
};

// ✅ CORRECT
export const getUserData = (userId: string): Promise<IUser> => {
  // ...
};

public async clickButton(): Promise<void> {
  // ...
}
```

---

## 2. Naming Conventions

### 2.1 Classes - PascalCase

```typescript
// ✅ CORRECT
class LoginPage { }
class UserApiController { }
class ApiClient { }
class TestDataManager { }
```

### 2.2 Methods and Functions - camelCase

```typescript
// ✅ CORRECT
public async performLogin(): Promise<void> { }
public async getUserById(userId: string): Promise<IUser> { }
private async validateEmail(): Promise<boolean> { }
```

### 2.3 Constants - UPPER_SNAKE_CASE

```typescript
// ✅ CORRECT
const DEFAULT_TIMEOUT: number = 30000;
const MAX_RETRY_ATTEMPTS: number = 3;
const API_BASE_URL: string = 'https://api.example.com';
```

### 2.4 Locators - Prefix with `lc` (Locator)

```typescript
// ✅ CORRECT
private readonly lcEmailInput: Locator = this.page.locator('#email');
private readonly lcLoginButton: Locator = this.page.locator('button:has-text("Login")');
private readonly lcErrorMessage: Locator = this.page.locator('[class*="error"]');

public async enterEmail(email: string): Promise<void> {
  await this.lcEmailInput.fill(email);
}
```

### 2.5 Interfaces and Types - PascalCase with I Prefix for Interfaces

```typescript
// ✅ CORRECT
interface IUser {
  id: string;
  email: string;
  name: string;
}

type UserRole = 'admin' | 'user' | 'guest';

interface IApiResponse<T> {
  status: number;
  data: T;
}
```

---

## 3. Page Object Model (POM) - Architecture

### 3.1 Base Page Structure

Every Page Object MUST extend `BasePage` and follow this structure:

```typescript
import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Common methods...
}

export class YourPage extends BasePage {
  // Private locators with 'lc' prefix
  private readonly lcElement: Locator = this.page.locator('selector');
  
  constructor(page: Page) {
    super(page);
  }
  
  // Public methods for interactions
  public async performAction(): Promise<void> {
    // ...
  }
}
```

### 3.2 Locator Management

- **Define locators as private properties** with `readonly` keyword
- **Use the `lc` prefix** to indicate locators
- **Keep locators close to their usage methods**

```typescript
// ✅ CORRECT
private readonly lcSubmitButton: Locator = this.page.locator('button[type="submit"]');

public async submitForm(): Promise<void> {
  await this.lcSubmitButton.click();
}
```

### 3.3 Method Documentation

Every public method MUST have JSDoc comments:

```typescript
/**
 * Perform login with email and password
 * @param email - User email address
 * @param password - User password
 * @throws Error if login fails
 */
public async performLogin(email: string, password: string): Promise<void> {
  // Implementation
}
```

---

## 4. API Testing - Architecture

### 4.1 API Client Structure

```typescript
export class ApiClient {
  private readonly axiosInstance: AxiosInstance;
  private readonly maxRetries: number;

  constructor(baseURL?: string, maxRetries: number = 3) {
    // Initialize
  }

  public async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    // Implementation with retry logic
  }

  public async post<T>(endpoint: string, data: any): Promise<ApiResponse<T>> {
    // Implementation with error handling
  }
}
```

### 4.2 Controllers - Inherit API Logic

```typescript
export class UserApiController {
  private readonly apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  public async getUserById(userId: string): Promise<ApiResponse> {
    return this.apiClient.get(`/users/${userId}`);
  }
}
```

---

## 5. Error Handling

### 5.1 Utilities Must Have Try-Catch

```typescript
// ✅ CORRECT
export const parseJsonFile = (filePath: string): any => {
  try {
    const fileContent = readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to parse JSON file: ${error.message}`);
    }
    throw error;
  }
};
```

### 5.2 Custom Error Classes

```typescript
// ✅ CORRECT
export class ApiError extends Error {
  public constructor(
    public readonly statusCode: number,
    public readonly message: string,
    public readonly response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
```

---

## 6. Utility Functions - `/utils` Folder

### 6.1 File Parsing Utilities

**JsonParser.ts**
```typescript
export const parseJsonFile = (filePath: string): Record<string, any> => {
  try {
    const content = readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as Record<string, any>;
  } catch (error) {
    throw new Error(`Failed to parse JSON: ${error}`);
  }
};

export const readJsonData = (filePath: string, key?: string): any => {
  const data = parseJsonFile(filePath);
  return key ? data[key] : data;
};
```

**ExcelReader.ts**
```typescript
export const readExcelFile = (filePath: string, sheetName?: string): any[] => {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheetName || 1);
    return worksheet?.getSheetValues() as any[];
  } catch (error) {
    throw new Error(`Failed to read Excel file: ${error}`);
  }
};
```

### 6.2 Custom Assertions

```typescript
// ✅ CORRECT
export const assertElementVisible = async (
  locator: Locator,
  message?: string
): Promise<void> => {
  if (!(await locator.isVisible())) {
    throw new Error(message || 'Element is not visible');
  }
};

export const assertTextContent = async (
  locator: Locator,
  expectedText: string
): Promise<void> => {
  const actualText = await locator.textContent();
  if (actualText !== expectedText) {
    throw new Error(`Expected "${expectedText}" but got "${actualText}"`);
  }
};
```

### 6.3 Logger Utility

```typescript
export enum LogLevel {
  INFO = 'info',
  DEBUG = 'debug',
  WARN = 'warn',
  ERROR = 'error',
}

export class Logger {
  private readonly logger: pino.Logger;

  constructor(module: string) {
    this.logger = pino({ level: getEnvironmentConfig().logLevel });
  }

  public info(message: string, data?: any): void {
    this.logger.info(data, message);
  }

  public error(message: string, error?: Error): void {
    this.logger.error(error, message);
  }
}
```

---

## 7. Test Structure

### 7.1 Test File Naming

```typescript
// ✅ CORRECT
// tests/ui/login.spec.ts
// tests/api/user-api.spec.ts
// tests/ui/checkout-flow.spec.ts
```

### 7.2 Test Template

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('should successfully login with valid credentials', async () => {
    await loginPage.performLogin('test@example.com', 'password123');
    // Assertions
  });

  test('should display error for invalid credentials', async () => {
    await loginPage.performLogin('test@example.com', 'wrongpassword');
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
  });
});
```

---

## 8. Configuration Files

### 8.1 env.setup.ts Structure

```typescript
interface EnvironmentSetup {
  env: string;
  baseURL: string;
  apiConfig: ApiConfig;
  auth: AuthCredentials;
  database: DatabaseConfig;
  logLevel: string;
}

export const getEnvironmentConfig = (): EnvironmentSetup => {
  // Return environment-specific configuration
};
```

### 8.2 playwright.config.ts Structure

- Define environment-specific URLs
- Configure parallel execution
- Set up reporters (HTML, JSON, JUnit)
- Configure retry logic and timeouts

---

## 9. Git Hygiene

### 9.1 Files to Ignore (.gitignore)

```
node_modules/
test-results/
playwright-report/
.env
.env.local
*.key
*.pem
screenshots/
temp-downloads/
coverage/
dist/
build/
*.log
```

### 9.2 Commit Messages

```
✓ "feat: add login page object"
✓ "fix: api retry logic"
✓ "test: add user creation tests"
✗ "update files"
✗ "fix bug"
```

---

## 10. Code Review Checklist

When creating or reviewing Page Objects, API Controllers, or utilities:

- [ ] All types are explicit (no `any`)
- [ ] All methods have access modifiers
- [ ] All methods have return types
- [ ] Naming conventions are followed
- [ ] JSDoc comments for public methods
- [ ] Error handling is in place
- [ ] Locators use `lc` prefix
- [ ] No hardcoded values (use constants)
- [ ] Classes extend appropriate base classes
- [ ] No console.log (use Logger utility)

---

## 11. Quick Reference - DO's and DON'Ts

| DO ✓ | DON'T ✗ |
|------|--------|
| Use explicit types | Use `any` type |
| Use access modifiers | Omit access modifiers |
| Use try-catch in utils | Swallow errors silently |
| Use constants | Hardcode values |
| Use `lc` prefix for locators | Generic locator names |
| Document public methods | Leave methods undocumented |
| Use camelCase for methods | Use PascalCase for methods |
| Use PascalCase for classes | Use camelCase for classes |
| Use Logger utility | Use console.log |
| Extend BasePage | Create standalone pages |

---

## 12. When to Ask for Guidance

If you encounter any of these situations, ask for clarification:

- Unclear naming convention for a specific component
- Ambiguous typing requirements
- Potential architectural pattern conflicts
- Test data structure not covered in this guide
- Security concerns related to credential handling

---

**Last Updated**: 2024
**Version**: 1.0.0
**Framework**: Playwright with TypeScript
