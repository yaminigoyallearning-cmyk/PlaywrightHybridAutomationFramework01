import { test, expect } from '@playwright/test';
import { ApiClient, UserApiController, AuthApiController } from '../../src/api/ApiClient';
import { Logger } from '../../utils/Logger';

const logger = new Logger('UserApiTests');

test.describe('User API - Integration Tests', () => {
  let apiClient: ApiClient;
  let userController: UserApiController;
  let authController: AuthApiController;
  let authToken: string;
  let testUserId: string;

  test.beforeAll(async () => {
    logger.info('Initializing API client');
    apiClient = new ApiClient();
    userController = new UserApiController(apiClient);
    authController = new AuthApiController(apiClient);
  });

  test('should successfully authenticate user', async () => {
    logger.info('Test: User authentication');
    const response = await authController.login('test@example.com', 'password123');

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('token');

    authToken = response.data.token;
    apiClient.setAuthToken(authToken);
    logger.info('✓ User authenticated successfully');
  });

  test('should create new user', async () => {
    logger.info('Test: Create new user');
    const userData = {
      email: 'newuser@example.com',
      name: 'Test User',
      password: 'SecurePassword123',
    };

    const response = await userController.createUser(userData);

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('id');
    expect(response.data.email).toBe(userData.email);

    testUserId = response.data.id;
    logger.info(`✓ User created successfully with ID: ${testUserId}`);
  });

  test('should retrieve user by ID', async () => {
    logger.info(`Test: Retrieve user by ID: ${testUserId}`);
    const response = await userController.getUserById(testUserId);

    expect(response.status).toBe(200);
    expect(response.data.id).toBe(testUserId);
    logger.info('✓ User retrieved successfully');
  });

  test('should update user details', async () => {
    logger.info(`Test: Update user ID: ${testUserId}`);
    const updatedData = {
      name: 'Updated User Name',
    };

    const response = await userController.updateUser(testUserId, updatedData);

    expect(response.status).toBe(200);
    expect(response.data.name).toBe(updatedData.name);
    logger.info('✓ User updated successfully');
  });

  test('should list users with pagination', async () => {
    logger.info('Test: List users with pagination');
    const response = await userController.listUsers(1, 10);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    logger.info(`✓ Retrieved ${response.data.length} users`);
  });

  test('should delete user', async () => {
    logger.info(`Test: Delete user ID: ${testUserId}`);
    const response = await userController.deleteUser(testUserId);

    expect(response.status).toBe(204);
    logger.info('✓ User deleted successfully');
  });

  test('should handle API errors gracefully', async () => {
    logger.info('Test: Handle API errors gracefully');
    let errorThrown = false;
    try {
      await userController.getUserById('invalid-id-12345');
    } catch (error) {
      errorThrown = true;
      logger.info('✓ API error handled correctly');
      expect(error).toBeDefined();
    }
    expect(errorThrown).toBe(true);
  });

  test.afterAll(async () => {
    logger.info('API tests cleanup completed');
  });
});
