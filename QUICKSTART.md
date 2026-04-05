# Quick Start Guide - Orange HRM Automation Framework

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
npx playwright install
```

### Step 2: Create Environment File
```bash
# Copy template to .env.qa
copy .env.qa.example .env.qa

# Edit .env.qa if needed (defaults work for demo)
```

### Step 3: Run Your First Test
```bash
# Run login test
npm run test:ui

# View results
npm run test:report
```

---

## Common Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run test:all` | Run all UI and API tests |
| `npm run test:ui` | Run UI tests only |
| `npm run test:ui:headed` | Run UI tests with visible browser |
| `npm run test:api` | Run API tests only |
| `npm run test:debug` | Debug mode (step through tests) |
| `npm run test:report` | View HTML test report |
| `npm run test:qa` | Run tests in QA environment |
| `npm run test:staging` | Run tests in Staging environment |
| `npm run test:prod` | Run tests in Production environment |
| `npm run lint` | Check code style |
| `npm run format` | Auto-fix code formatting |
| `npm run type-check` | Check TypeScript types |

---

## Orange HRM Demo Credentials

**Note**: These demo credentials are publicly available.

| Field | Value |
|-------|-------|
| URL | https://opensource-demo.orangehrmlive.com |
| Username | Admin |
| Password | admin123 |

---

## File Organization

```
src/pages/          → UI Page Objects
  ├── LoginPage.ts          (Orange HRM login)
  └── DashboardPage.ts      (Dashboard after login)

tests/ui/           → UI Test Specs  
  └── login.spec.ts         (Login tests)

tests/api/          → API Test Specs
  └── user-api.spec.ts      (API tests)

test-data/          → Test Data
  ├── login-test-data.json
  └── environment-config.json

utils/              → Utilities
  ├── Logger.ts
  ├── Assertions.ts
  ├── JsonParser.ts
  └── ExcelReader.ts

config/             → Configuration
  └── env.setup.ts
```

---

## Adding a New Test

### 1. Create Page Object (if needed)
```typescript
// src/pages/MyPage.ts
import { BasePage } from './LoginPage';
import { Locator } from '@playwright/test';

export class MyPage extends BasePage {
  private readonly lcMyButton: Locator = this.page.locator('button#my-btn');

  public async clickMyButton(): Promise<void> {
    await this.lcMyButton.click();
  }
}
```

### 2. Create Test
```typescript
// tests/ui/my-test.spec.ts
import { test, expect } from '@playwright/test';
import { MyPage } from '../../src/pages/MyPage';
import { Logger } from '../../utils/Logger';

const logger = new Logger('MyTests');

test.describe('My Test Suite', () => {
  let myPage: MyPage;

  test.beforeEach(async ({ page }) => {
    myPage = new MyPage(page);
  });

  test('should do something', async () => {
    logger.info('Starting test');
    await myPage.clickMyButton();
    expect(true).toBe(true);
  });
});
```

### 3. Run Test
```bash
npm run test:ui
```

---

## Using Test Data

### JSON Files
```typescript
import { readJsonData, readJsonArray } from '../../utils/JsonParser';

// Read entire file
const allData = readJsonFile('test-data/mydata.json');

// Read specific key
const credentials = readJsonData('test-data/login-test-data.json', 'validCredentials');

// Read array
const users = readJsonArray('test-data/users.json');
```

### Excel Files
```typescript
import { readExcelAsObjects } from '../../utils/ExcelReader';

const rows = await readExcelAsObjects('test-data/data.xlsx', 'Sheet1');

rows.forEach(row => {
  console.log(row.email, row.name);
});
```

---

## Logging

```typescript
import { Logger } from '../../utils/Logger';

const logger = new Logger('MyFeature');

logger.info('Test started', { userId: 123 });
logger.debug('Debug info', { data: testData });
logger.warn('Warning condition', { warning: 'details' });
logger.error('Error occurred', error);
```

---

## Custom Assertions

```typescript
import { 
  assertElementVisible, 
  assertTextContent,
  assertAttributeValue,
  assertElementCount 
} from '../../utils/Assertions';

await assertElementVisible(loginButton, 'Login button must be visible');
await assertTextContent(heading, 'Welcome');
await assertAttributeValue(input, 'type', 'email');
await assertElementCount(rows, 5);
```

---

## Docker Usage

### Build and Run
```bash
# Build image
docker build -t playwright-tests .

# Run tests
docker run playwright-tests

# Run with environment variables
docker run -e TEST_ENV=qa playwright-tests

# Extract results
docker run -v $(pwd)/test-results:/app/test-results playwright-tests
```

### Docker Compose
```bash
# Start all services
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

---

## Debugging Tests

### Interactive Debugging
```bash
npm run test:debug
```

### Run Single Test
```bash
npx playwright test tests/ui/login.spec.ts -g "should successfully login"
```

### With Traces
```bash
npx playwright test --trace on
npm run test:report  # View traces in report
```

### Show Browser
```bash
npm run test:ui:headed
```

---

## Troubleshooting

### 1. Selector Not Working
- Use browser DevTools to inspect element
- Update selector in page object
- Test selector: `page.locator('your-selector').isVisible()`

### 2. Tests Timing Out
- Increase timeout: `page.setDefaultTimeout(60000)`
- Check network connectivity
- Verify application is running

### 3. Authentication Issues
- Verify credentials in `.env` file
- Check if demo app is accessible
- Review error messages in test report

### 4. Browser Issues
```bash
npx playwright install --with-deps
```

---

## Environment Variables

Set in `.env.qa`, `.env.staging`, `.env.prod`:

```env
# Required
TEST_ENV=qa
BASE_URL=https://opensource-demo.orangehrmlive.com
TEST_USER=Admin
TEST_PASSWORD=admin123

# Optional
API_BASE_URL=https://opensource-demo.orangehrmlive.com/web/index.php/api
API_TIMEOUT=30000
LOG_LEVEL=info
```

---

## Key Concepts

### Page Object Model
- Encapsulates UI interactions
- One Page Object per page/component
- Reusable methods for test scenarios

### Locator Naming
- `lc` prefix for Web Locators
- Example: `lcLoginButton`, `lcEmailInput`

### Access Modifiers
- `public` for methods called by tests
- `private` for internal methods
- `protected` for methods used by child classes

### Logger Usage
- One logger per test file or class
- Include meaningful messages
- Use for debugging and reporting

---

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Orange HRM Documentation](https://www.orangehrm.com/resources/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- See `claud.md` for detailed coding standards
- See `README.md` for complete documentation

---

## Need Help?

1. Check `claud.md` for coding standards
2. Review existing Page Objects for patterns
3. Look at test examples in `tests/` folder
4. Check error messages in `playwright-report/`
5. Run in debug mode: `npm run test:debug`

---

**Happy Testing! 🎭**
