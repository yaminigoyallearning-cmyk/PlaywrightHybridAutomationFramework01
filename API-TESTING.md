# API Testing Guide

## Overview

The framework includes a robust API testing layer through the `ApiClient` class and various API Controllers. This guide covers API testing best practices and implementation patterns.

---

## ApiClient Features

### Automatic Retry Logic
```typescript
// Automatically retries failed requests (default: 3 attempts)
const apiClient = new ApiClient(baseURL, 3);
```

### Error Handling
```typescript
try {
  const response = await apiClient.get('/users/123');
  console.log(response.status, response.data);
} catch (error) {
  console.error('API Error:', error);
}
```

### Bearer Token Authentication
```typescript
const apiClient = new ApiClient();
apiClient.setAuthToken('your-jwt-token');

// All subsequent requests will include Authorization header
const response = await apiClient.get('/protected-endpoint');
```

---

## Supported HTTP Methods

### GET Request
```typescript
const response = await apiClient.get<User>('/users/123');
// response.status, response.data, response.headers
```

### POST Request
```typescript
const response = await apiClient.post<User>('/users', {
  name: 'John Doe',
  email: 'john@example.com'
});
```

### PUT Request (Full Update)
```typescript
const response = await apiClient.put<User>('/users/123', {
  name: 'Jane Doe',
  email: 'jane@example.com'
});
```

### PATCH Request (Partial Update)
```typescript
const response = await apiClient.patch<User>('/users/123', {
  name: 'Jane Smith'
});
```

### DELETE Request
```typescript
const response = await apiClient.delete<void>('/users/123');
```

---

## API Response Structure

```typescript
interface ApiResponse<T> {
  status: number;           // HTTP status code
  data: T;                  // Response data
  headers: Record<string, any>; // Response headers
}
```

### Example Usage
```typescript
const response = await apiClient.get<{ id: string; name: string }>('/user');

if (response.status === 200) {
  console.log('User ID:', response.data.id);
  console.log('User Name:', response.data.name);
}
```

---

## API Controllers

Pre-built controllers for common API operations:

### UserApiController
```typescript
import { ApiClient, UserApiController } from '../src/api/ApiClient';

const apiClient = new ApiClient();
const userController = new UserApiController(apiClient);

// Get user
const user = await userController.getUserById('user-123');

// Create user
const newUser = await userController.createUser({
  email: 'user@example.com',
  name: 'Test User'
});

// Update user
const updated = await userController.updateUser('user-123', {
  name: 'Updated Name'
});

// Delete user
await userController.deleteUser('user-123');

// List users
const users = await userController.listUsers(1, 20);
```

### AuthApiController
```typescript
import { ApiClient, AuthApiController } from '../src/api/ApiClient';

const apiClient = new ApiClient();
const authController = new AuthApiController(apiClient);

// Login
const loginResponse = await authController.login('user@example.com', 'password');
const token = loginResponse.data.token;

// Set token for authenticated requests
apiClient.setAuthToken(token);

// Refresh token
const newToken = await authController.refreshToken();

// Verify token
const verification = await authController.verifyToken();

// Logout
await authController.logout();
```

---

## Creating Custom Controllers

### Step 1: Define Interface
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
}
```

### Step 2: Create Controller
```typescript
export class ProductApiController {
  private readonly apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  public async getProduct(productId: string): Promise<ApiResponse<Product>> {
    return this.apiClient.get(`/products/${productId}`);
  }

  public async getAllProducts(): Promise<ApiResponse<Product[]>> {
    return this.apiClient.get('/products');
  }

  public async createProduct(productData: Omit<Product, 'id'>): Promise<ApiResponse<Product>> {
    return this.apiClient.post('/products', productData);
  }
}
```

### Step 3: Use in Tests
```typescript
const apiClient = new ApiClient();
const productController = new ProductApiController(apiClient);

const product = await productController.getProduct('prod-123');
expect(product.status).toBe(200);
expect(product.data.name).toBeDefined();
```

---

## API Test Example

```typescript
import { test, expect } from '@playwright/test';
import { ApiClient, UserApiController } from '../../src/api/ApiClient';
import { Logger } from '../../utils/Logger';

const logger = new Logger('UserApiTests');

test.describe('User API Tests', () => {
  let apiClient: ApiClient;
  let userController: UserApiController;

  test.beforeAll(() => {
    logger.info('Initializing API client');
    apiClient = new ApiClient();
    userController = new UserApiController(apiClient);
  });

  test('should get user details', async () => {
    logger.info('Test: Get user details');
    
    const response = await userController.getUserById('user-123');
    
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('id');
    expect(response.data).toHaveProperty('name');
    
    logger.info(`✓ Retrieved user: ${response.data.name}`);
  });

  test('should create new user', async () => {
    logger.info('Test: Create new user');
    
    const userData = {
      name: 'Test User',
      email: 'test@example.com'
    };

    const response = await userController.createUser(userData);
    
    expect(response.status).toBe(201);
    expect(response.data.email).toBe(userData.email);
    
    logger.info(`✓ User created with ID: ${response.data.id}`);
  });

  test('should handle API errors', async () => {
    logger.info('Test: Handle API errors');
    
    try {
      await userController.getUserById('invalid-id');
      expect.fail('Should have thrown error');
    } catch (error) {
      logger.info('✓ Error handled correctly');
      expect(error).toBeDefined();
    }
  });
});
```

---

## Request Configuration

### Custom Headers
```typescript
const response = await apiClient.get('/endpoint', {
  headers: {
    'X-Custom-Header': 'value'
  }
});
```

### Query Parameters
```typescript
const response = await apiClient.get('/users', {
  params: {
    page: 1,
    limit: 10,
    sort: 'name'
  }
});
```

### Custom Timeout
```typescript
const response = await apiClient.get('/slow-endpoint', {
  timeout: 60000 // 60 seconds
});
```

---

## Response Assertions

### Status Code
```typescript
const response = await apiClient.post('/users', userData);
expect(response.status).toBe(201);
```

### Response Data
```typescript
expect(response.data).toHaveProperty('id');
expect(response.data.name).toBe('Expected Name');
expect(response.data.email).toMatch(/@example\.com$/);
```

### Response Headers
```typescript
expect(response.headers['content-type']).toContain('application/json');
```

---

## Error Handling

### API Error Interface
```typescript
interface ApiErrorResponse {
  status: number;
  message: string;
  error: string;
}
```

### Catching Errors
```typescript
try {
  const response = await apiClient.get('/users/invalid');
} catch (error) {
  if (error instanceof ApiError) {
    console.log('Status:', error.statusCode);
    console.log('Message:', error.message);
  }
}
```

---

## Best Practices

### ✅ DO

1. **Use Controllers** for organized API operations
2. **Check Status Codes** explicitly
3. **Log API Calls** for debugging
4. **Handle Errors** gracefully
5. **Use Type Generics** for type safety
6. **Set Auth Tokens** at test setup
7. **Test Error Scenarios** (4xx, 5xx responses)

### ❌ DON'T

1. Hardcode URLs in tests
2. Skip error handling
3. Use `any` types
4. Ignore response codes
5. Store sensitive data in code
6. Retry idempotent operations repeatedly
7. Test without proper assertions

---

## Orange HRM API Endpoints

### Note
Some endpoints may require authentication. Check Orange HRM documentation for specific requirements.

### Common Patterns
```bash
# List
GET /api/v1/resource?limit=10&offset=0

# Get Single
GET /api/v1/resource/{id}

# Create
POST /api/v1/resource

# Update
PUT /api/v1/resource/{id}

# Delete
DELETE /api/v1/resource/{id}
```

---

## Debugging API Issues

### 1. Enable Detailed Logging
```typescript
const logger = new Logger('ApiDebug');
logger.info('Request:', { method, url, data });
logger.info('Response:', { status, data });
```

### 2. Inspect Network Tab
Use browser DevTools to see actual request/response

### 3. Check Environment Variables
Verify `API_BASE_URL` and credentials in `.env` file

### 4. Test with Postman/cURL
```bash
curl -X GET https://your-api.com/endpoint \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json"
```

---

## Advanced Patterns

### Retry with Backoff
Already implemented in `ApiClient`:
```
Attempt 1: Immediate
Attempt 2: Wait 1000ms
Attempt 3: Wait 2000ms
```

### Token Refresh
```typescript
const token = await authController.refreshToken();
apiClient.setAuthToken(token.data.token);
```

### Batch Operations
```typescript
const userIds = ['1', '2', '3'];
const users = await Promise.all(
  userIds.map(id => userController.getUserById(id))
);
```

---

## Resources

- [Axios Documentation](https://axios-http.com/)
- [HTTP Status Codes](https://httpwg.org/specs/rfc9110.html#status.codes)
- [REST API Best Practices](https://restfulapi.net/)
- See `/tests/api/` for more examples

---

**Happy API Testing! 🚀**
