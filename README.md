# Playwright Hybrid Automation Framework - Orange HRM Demo

A comprehensive, production-ready hybrid automation framework built with **Playwright** and **TypeScript** supporting both **UI** and **API** testing. This framework is configured to work with the Orange HRM demo application.

## 📋 Table of Contents

- [Framework Overview](#framework-overview)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Running Tests](#running-tests)
- [Configuration](#configuration)
- [Page Objects](#page-objects)
- [API Testing](#api-testing)
- [Utilities](#utilities)
- [Coding Standards](#coding-standards)

---

## Framework Overview

This framework is designed for:
- **Multi-Environment Testing**: QA, Staging, Production
- **Parallel Test Execution**: Optimized for scalability
- **Page Object Model (POM)**: Clean and maintainable test code
- **Hybrid Testing**: UI automation + API testing in one framework
- **TypeScript Strict Mode**: Type-safe code with mandatory access modifiers
- **Comprehensive Logging**: Structured logging with Pino
- **Custom Assertions**: Reusable assertion utilities

**Demo Application**: [Orange HRM](https://opensource-demo.orangehrmlive.com/)
- **URL**: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- **Demo Credentials**: 
  - Username: `Admin`
  - Password: `admin123`

---

## Architecture

### Design Patterns

1. **Page Object Model (POM)**
   - Encapsulates UI interactions
   - Reduces test maintenance
   - Improves code reusability

2. **Base Page Class**
   - Common methods for all page objects
   - Navigation, waiting, screenshots

3. **API Client with Retry Logic**
   - Automatic retry on failures
   - Error handling and logging

4. **Separation of Concerns**
   - Config: Environment-specific settings
   - Pages: UI interactions
   - Tests: Test scenarios
   - Utils: Shared utilities

---

## Quick Start

### 1. Prerequisites

- Node.js 16+ 
- npm or yarn
- Git

### 2. Installation

```bash
# Clone or navigate to project
cd PlaywrightHybridAutomationFramework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### 3. Environment Setup

```bash
# Create .env.qa file (copy from .env.qa.example)
copy .env.qa.example .env.qa

# For other environments:
copy .env.qa.example .env.staging
copy .env.qa.example .env.prod
```

### 4. Run Tests

```bash
# Run all tests
npm run test:all

# Run UI tests only
npm run test:ui

# Run API tests only  
npm run test:api

# Run with specific environment
npm run test:qa          # Default
npm run test:staging
npm run test:prod

# Run in headed mode (see browser)
npm run test:ui:headed

# Debug mode
npm run test:debug
```

---

## Project Structure

```
PlaywrightHybridAutomationFramework/
├── .github/workflows/              # CI/CD pipelines
├── src/
│   ├── pages/                      # Page Objects
│   │   ├── LoginPage.ts           # Orange HRM login
│   │   └── DashboardPage.ts       # Dashboard after login
│   └── api/
│       └── ApiClient.ts            # HTTP client & controllers
├── tests/
│   ├── ui/
│   │   └── login.spec.ts          # UI tests
│   └── api/
│       └── user-api.spec.ts       # API tests
├── test-data/
│   ├── login-test-data.json       # Test credentials
│   └── environment-config.json    # Environment URLs
├── utils/
│   ├── Logger.ts                  # Logging utility
│   ├── JsonParser.ts              # JSON file parsing
│   ├── ExcelReader.ts             # Excel file reading
│   └── Assertions.ts              # Custom assertions
├── config/
│   └── env.setup.ts               # Configuration handler
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript config
├── claud.md                       # Coding standards
├── .gitignore                     # Git ignore rules
├── .dockerignore                  # Docker ignore rules
└── package.json                   # Dependencies

```

---

## Key Features

### 1. **Multi-Environment Support**

Switch environments via `TEST_ENV` variable:

```bash
TEST_ENV=qa npm run test:ui       # QA
TEST_ENV=staging npm run test:ui  # Staging
TEST_ENV=prod npm run test:ui     # Production
```

### 2. **Type Safety**

- Strict TypeScript mode enabled
- Mandatory access modifiers: `public`, `private`, `protected`
- No `any` type allowed
- Full type annotations required

### 3. **Page Object Model**

```typescript
// Example: LoginPage extends BasePage
export class LoginPage extends BasePage {
  private readonly lcUsernameInput: Locator;
  private readonly lcPasswordInput: Locator;
  
  public async performLogin(username: string, password: string): Promise<void> {
    // Implementation
  }
}
```

### 4. **Logger Utility**

```typescript
import { Logger } from '../../utils/Logger';

const logger = new Logger('MyModule');
logger.info('Login successful');
logger.error('Login failed', error);
```

### 5. **Custom Assertions**

```typescript
import { assertElementVisible, assertTextContent } from '../../utils/Assertions';

await assertElementVisible(loginButton, 'Login button should be visible');
await assertTextContent(heading, 'Dashboard');
```

### 6. **Excel & JSON Data**

```typescript
import { readJsonArray, readJsonData } from '../../utils/JsonParser';
import { readExcelAsObjects } from '../../utils/ExcelReader';

const users = await readJsonArray('test-data/users.json');
const rows = await readExcelAsObjects('test-data/data.xlsx');
```

---

## Running Tests

### All Tests
```bash
npm run test:all
```

### UI Tests Only
```bash
npm run test:ui
npm run test:ui:headed        # With browser visible
```

### API Tests Only
```bash
npm run test:api
```

### Specific Environment
```bash
npm run test:qa              # QA environment
npm run test:staging         # Staging environment
npm run test:prod            # Production environment
```

### Debug Mode
```bash
npm run test:debug
```

### View Report
```bash
npm run test:report
```

---

## Configuration

### Environment Variables

Create `.env.qa`, `.env.staging`, `.env.prod` files:

```env
TEST_ENV=qa
BASE_URL=https://opensource-demo.orangehrmlive.com
API_BASE_URL=https://opensource-demo.orangehrmlive.com/web/index.php/api
TEST_USER=Admin
TEST_PASSWORD=admin123
LOG_LEVEL=info
```

### Playwright Configuration

Key settings in `playwright.config.ts`:

```typescript
// Parallel execution
fullyParallel: true

// Browsers
projects: [
  { name: 'chromium', ... },
  { name: 'firefox', ... },
  { name: 'webkit', ... },
  { name: 'Mobile Chrome', ... },
  { name: 'Mobile Safari', ... }
]

// Reporters
reporter: [
  ['html'],
  ['json'],
  ['junit'],
  ['list']
]
```

---

## Page Objects

### LoginPage

Manages login interactions for Orange HRM.

```typescript
import { LoginPage } from '../src/pages/LoginPage';

const loginPage = new LoginPage(page);

// Navigate to login
await loginPage.navigateToLoginPage();

// Perform login
await loginPage.performLogin('Admin', 'admin123');

// Check visibility
const isLoaded = await loginPage.isLoginPageLoaded();

// Check error
const errorVisible = await loginPage.isErrorMessageVisible();
```

### DashboardPage

Manages dashboard interactions after successful login.

```typescript
import { DashboardPage } from '../src/pages/DashboardPage';

const dashboard = new DashboardPage(page);

// Verify dashboard
await dashboard.isDashboardLoaded();

// Navigate menus
await dashboard.clickAdminMenu();
await dashboard.clickPIMMenu();

// Logout
await dashboard.logout();
```

---

## API Testing

### ApiClient Usage

```typescript
import { ApiClient, UserApiController } from '../src/api/ApiClient';

const apiClient = new ApiClient();
const userController = new UserApiController(apiClient);

// Get user
const response = await userController.getUserById('user-123');
expect(response.status).toBe(200);

// Create user
const newUserResponse = await userController.createUser({
  email: 'user@example.com',
  name: 'Test User'
});
```

### Features

- ✅ Automatic retry logic (configurable attempts)
- ✅ Error handling and logging
- ✅ Request/response logging
- ✅ Support for all HTTP methods (GET, POST, PUT, PATCH, DELETE)
- ✅ Bearer token authentication

---

## Utilities

### Logger

```typescript
logger.info('Test started');
logger.debug('Debug information');
logger.warn('Warning message');
logger.error('Error occurred', error);
```

### JSON Parser

```typescript
const data = readJsonFile('test-data/data.json');
const users = readJsonArray('test-data/users.json');
const config = readJsonData('test-data/config.json', 'qa');
```

### Excel Reader

```typescript
const rows = await readExcelFile('test-data/data.xlsx');
const objects = await readExcelAsObjects('test-data/data.xlsx', 'Sheet1');
const sheetNames = await getExcelSheetNames('test-data/data.xlsx');
```

### Custom Assertions

```typescript
await assertElementVisible(element);
await assertTextContent(element, 'Expected Text');
await assertAttributeValue(element, 'class', 'active');
await assertElementCount(elements, 5);
await assertElementEnabled(button);
await assertElementDisabled(field);
```

---

## Coding Standards

See **claud.md** for comprehensive coding standards:

### Key Rules

1. **Access Modifiers** - Mandatory on all properties/methods
2. **Type Safety** - Explicit types, no `any`
3. **Naming Conventions**
   - Classes: `PascalCase` (e.g., `LoginPage`)
   - Methods: `camelCase` (e.g., `performLogin`)
   - Constants: `UPPER_SNAKE_CASE`
   - Locators: `lc` prefix (e.g., `lcLoginButton`)
4. **Documentation** - JSDoc for public methods
5. **Error Handling** - Try-catch in utilities

---

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Run Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install
      - run: npm run test:all
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Troubleshooting

### Tests Timing Out
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify application is running

### Selector Not Found
- Verify selector in browser DevTools
- Update locator with `lc` prefix convention
- Check for dynamic content loading

### Authentication Issues
- Verify `.env` file has correct credentials
- Check if Orange HRM demo is accessible
- Review auth token expiration

### Browser Installation Issues
```bash
npx playwright install --with-deps
```

---

## Best Practices

1. ✅ Use Page Objects for all UI interactions
2. ✅ Keep tests focused and independent
3. ✅ Use descriptive test names
4. ✅ Log important steps
5. ✅ Handle errors gracefully
6. ✅ Use environment variables for secrets
7. ✅ Review `claud.md` before creating new code
8. ✅ Follow TypeScript strict mode
9. ✅ Write custom assertions for repeated checks
10. ✅ Document public methods

---

## Contributing

1. Follow coding standards in `claud.md`
2. Ensure TypeScript compiles without errors
3. Run tests locally before committing
4. Add tests for new features
5. Update documentation as needed

---

## License

MIT

---

## Support

For questions or issues:
1. Review `claud.md` for coding standards
2. Check existing Page Objects for patterns
3. Review test examples in `tests/` folder
4. Check configuration in `config/env.setup.ts`

---

**Last Updated**: April 2026
**Framework Version**: 1.0.0
**Playwright Version**: 1.40+
**Supported Node**: 16+
