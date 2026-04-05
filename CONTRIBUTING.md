# Contributing to Playwright Hybrid Automation Framework

## Code Quality Standards

All contributions must comply with the standards defined in `claud.md`. Please review that file before submitting changes.

---

## Getting Started

### 1. Fork and Clone
```bash
git clone https://github.com/yourusername/PlaywrightHybridAutomationFramework.git
cd PlaywrightHybridAutomationFramework
```

### 2. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Install Dependencies
```bash
npm install
npx playwright install
```

---

## Development Workflow

### 1. Make Your Changes
```bash
# Edit code following claud.md standards
```

### 2. Code Quality Checks
```bash
# Format code
npm run format

# Lint code
npm run lint

# Type check
npm run type-check
```

### 3. Test Your Changes
```bash
# Run all tests
npm run test:all

# Run specific test
npx playwright test tests/ui/login.spec.ts
```

### 4. Before Commit
```bash
# Install pre-commit hooks (recommended)
npx husky install

# Run all checks
npm run format && npm run lint && npm run type-check
```

---

## Change Types

### Adding a New Page Object

**Location**: `src/pages/YourPage.ts`

**Template**:
```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './LoginPage';
import { Logger } from '../utils/Logger';

/**
 * Description of your page
 */
export class YourPage extends BasePage {
  private readonly logger: Logger = new Logger('YourPage');
  
  // Private locators with 'lc' prefix
  private readonly lcButton: Locator = this.page.locator('selector');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to page
   */
  public async navigateToYourPage(): Promise<void> {
    await this.navigateTo('/your-path');
    await this.waitForPageLoad();
    this.logger.info('Navigated to Your Page');
  }

  /**
   * Public method description
   */
  public async yourMethod(): Promise<void> {
    await this.lcButton.click();
    this.logger.info('Action performed');
  }
}
```

**Checklist**:
- [ ] Extends `BasePage`
- [ ] All properties have access modifiers (private/public/protected)
- [ ] All methods have explicit return types
- [ ] Locators use `lc` prefix
- [ ] JSDoc comments for public methods
- [ ] Logger instance created
- [ ] No hardcoded values

### Adding a New Test

**Location**: `tests/ui/feature.spec.ts` or `tests/api/feature.spec.ts`

**Template**:
```typescript
import { test, expect } from '@playwright/test';
import { YourPage } from '../../src/pages/YourPage';
import { Logger } from '../../utils/Logger';

const logger = new Logger('YourFeatureTests');

test.describe('Your Feature Tests', () => {
  let page: YourPage;

  test.beforeEach(async ({ page: playwrightPage }) => {
    logger.info('Test setup');
    page = new YourPage(playwrightPage);
    // Setup actions
  });

  test('should perform specific action', async () => {
    logger.info('Test: Your test description');
    
    await page.yourMethod();
    
    // Assertions
    expect(true).toBe(true);
    logger.info('✓ Test passed');
  });

  test.afterEach(async () => {
    logger.info('Test cleanup');
  });
});
```

**Checklist**:
- [ ] Follows test naming convention
- [ ] Uses appropriate logger
- [ ] Includes beforeEach/afterEach hooks
- [ ] Has meaningful assertions
- [ ] Logging included
- [ ] Independent from other tests

### Adding API Functionality

**Location**: `src/api/ApiClient.ts` (or new controller file)

**Template**:
```typescript
export class YourApiController {
  private readonly apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  /**
   * Description of API method
   * @param param - Parameter description
   * @returns Promise<ApiResponse<T>>
   */
  public async yourMethod(param: string): Promise<ApiResponse> {
    return this.apiClient.get(`/endpoint/${param}`);
  }
}
```

**Checklist**:
- [ ] Inherits/uses `ApiClient`
- [ ] Explicit return types
- [ ] JSDoc comments
- [ ] Error handling logic
- [ ] Proper HTTP method (GET/POST/etc)

### Adding a Utility

**Location**: `utils/YourUtil.ts`

**Template**:
```typescript
import { Logger } from './Logger';

const logger = new Logger('YourUtil');

/**
 * Description of utility function
 * @param param - Parameter description
 * @returns Return type description
 * @throws Error if something fails
 */
export const yourUtilFunction = (param: string): string => {
  try {
    // Implementation
    logger.info('Operation successful');
    return result;
  } catch (error) {
    logger.error('Operation failed', error as Error);
    throw error;
  }
};
```

**Checklist**:
- [ ] Explicit types (no `any`)
- [ ] Try-catch error handling
- [ ] Logging implemented
- [ ] JSDoc comments
- [ ] Unit testable

---

## Commit Message Guidelines

Use semantic commit messages:

```bash
git commit -m "feat: add login page object"
git commit -m "fix: resolve flaky selector in dashboard"
git commit -m "test: add user creation tests"
git commit -m "docs: update README with examples"
```

### Format: `type(scope): message`

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `test`: Test additions/changes
- `docs`: Documentation changes
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `ci`: CI/CD changes
- `chore`: Other changes

---

## Pull Request Process

### 1. Before Creating PR
- [ ] Code follows `claud.md` standards
- [ ] All tests pass locally
- [ ] Linting passes: `npm run lint`
- [ ] TypeScript compiles: `npm run type-check`
- [ ] Code formatted: `npm run format`

### 2. Create Pull Request
```bash
git push origin feature/your-feature-name
```

### 3. PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation

## Changes
- Change 1
- Change 2

## Testing Done
- Test 1: Passed
- Test 2: Passed

## Screenshots (if applicable)
[Add screenshots]
```

### 4. PR Checklist
- [ ] Code follows style guide (`claud.md`)
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Tests added/updated
- [ ] No console.logs left (use Logger)
- [ ] No hardcoded credentials
- [ ] No breaking changes

---

## Code Review Guidelines

### When Reviewing

**Check for**:
1. ✅ Follows `claud.md` standards
2. ✅ Proper type safety (no `any`)
3. ✅ Access modifiers present
4. ✅ Error handling implemented
5. ✅ Logging added
6. ✅ Tests included
7. ✅ No hardcoded values
8. ✅ Documentation updated

**Example Review Comment**:
```
# Suggestion: Access modifier missing
Missing `public` modifier on method.

```typescript
- public async getData() {
+ public async authenticate(): Promise<boolean> {
  // ...
}
```

This follows the standard in `claud.md`.
```

---

## Testing Guidelines

### Unit Tests
- Test utilities and helper functions
- Place in same directory as source
- Naming: `filename.test.ts`

### Integration Tests
- Test Page Object interactions
- Location: `tests/ui/`
- Naming: `feature.spec.ts`

### API Tests
- Test API endpoints
- Location: `tests/api/`
- Naming: `api-feature.spec.ts`

### Test Template
```typescript
test('should [expected behavior]', async () => {
  // Arrange - setup
  
  // Act - perform action
  
  // Assert - verify result
});
```

---

## Documentation

### Update When
- [ ] Adding new feature → Add to README.md
- [ ] Changing architecture → Update `claud.md`
- [ ] Adding API endpoints → Update `API-TESTING.md`
- [ ] CLI commands change → Update `QUICKSTART.md`

### Documentation Standards
- Use clear, concise language
- Include code examples
- Update Table of Contents if needed
- Keep examples up-to-date

---

## Report Bugs

**Location**: Create an Issue with:

```markdown
## Description
What is the bug?

## Steps to Reproduce
1. Step 1
2. Step 2

## Expected Behavior
What should happen?

## Actual Behavior  
What happens instead?

## Environment
- Node version: 
- Playwright version:
- OS: Windows/Mac/Linux

## Screenshots
[Attach if relevant]
```

---

## Feature Requests

**Location**: Create an Issue with:

```markdown
## Feature Description
What feature is needed?

## Use Case
Why is it needed?

## Proposed Solution
How should it work?

## Alternatives Considered
What else could work?
```

---

## Development Tools

### Recommended IDE Extensions
- ESLint
- Prettier
- Thunder Client (API testing)

### Debugging Tools
```bash
npm run test:debug          # Debug mode
npx playwright codegen      # Record tests
npx playwright test:report  # View results
```

---

## Performance Best Practices

### Page Objects
- Minimize locator creation
- Reuse common methods
- Cache selectors

### Tests
- Use parallel execution
- Avoid unnecessary waits
- Batch similar operations

### API Calls
- Implement caching where possible
- Use batch endpoints
- Handle pagination efficiently

---

## Security Guidelines

### ✅ DO
- Use environment variables for secrets
- .gitignore sensitive files
- Use Bearer tokens instead of basic auth
- Rotate API keys regularly

### ❌ DON'T
- Commit `.env` files
- Hardcode credentials
- Log sensitive data
- Store keys in code

---

## Getting Help

1. **Check existing issues** - Your question may be answered
2. **Review claud.md** - Coding standards guide
3. **Check tests** - See examples in existing tests
4. **Ask in issue** - Tag `@maintainers` for help

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

## Recognition

Contributors are recognized in:
- Git history
- Commit messages
- GitHub contributors page

Thank you for contributing! 🎉
