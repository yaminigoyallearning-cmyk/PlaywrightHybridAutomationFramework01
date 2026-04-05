import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from 'axios';
import { getEnvironmentConfig } from '../../config/env.setup';

interface ApiResponse<T = any> {
  status: number;
  data: T;
  headers: Record<string, any>;
}

interface ApiErrorResponse {
  status: number;
  message: string;
  error: string;
}

/**
 * API Client Utility
 * Handles all HTTP requests with retry logic, error handling, and logging
 */
export class ApiClient {
  private readonly axiosInstance: AxiosInstance;
  private readonly maxRetries: number;
  private readonly retryDelay: number = 1000;

  constructor(baseURL?: string, maxRetries: number = 3) {
    const envConfig = getEnvironmentConfig();
    this.maxRetries = maxRetries;

    this.axiosInstance = axios.create({
      baseURL: baseURL || envConfig.apiConfig.baseURL,
      timeout: envConfig.apiConfig.timeout,
      headers: envConfig.apiConfig.headers,
    });
  }

  /**
   * Set authorization token
   * @param token - JWT or API token
   */
  public setAuthToken(token: string): void {
    this.axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Perform GET request with retry logic
   * @param endpoint - API endpoint
   * @param config - Axios request configuration
   */
  public async get<T = any>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(() =>
      this.axiosInstance.get<T>(endpoint, config)
    );
  }

  /**
   * Perform POST request with retry logic
   * @param endpoint - API endpoint
   * @param data - Request payload
   * @param config - Axios request configuration
   */
  public async post<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(() =>
      this.axiosInstance.post<T>(endpoint, data, config)
    );
  }

  /**
   * Perform PUT request with retry logic
   * @param endpoint - API endpoint
   * @param data - Request payload
   * @param config - Axios request configuration
   */
  public async put<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(() =>
      this.axiosInstance.put<T>(endpoint, data, config)
    );
  }

  /**
   * Perform PATCH request with retry logic
   * @param endpoint - API endpoint
   * @param data - Request payload
   * @param config - Axios request configuration
   */
  public async patch<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(() =>
      this.axiosInstance.patch<T>(endpoint, data, config)
    );
  }

  /**
   * Perform DELETE request with retry logic
   * @param endpoint - API endpoint
   * @param config - Axios request configuration
   */
  public async delete<T = any>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.executeWithRetry(() =>
      this.axiosInstance.delete<T>(endpoint, config)
    );
  }

  /**
   * Execute request with retry logic on failure
   * @param requestFn - Function that performs the request
   */
  private async executeWithRetry<T>(
    requestFn: () => Promise<AxiosResponse<T>>
  ): Promise<ApiResponse<T>> {
    let lastError: AxiosError | null = null;

    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        const response = await requestFn();
        return {
          status: response.status,
          data: response.data,
          headers: response.headers,
        };
      } catch (error) {
        lastError = error as AxiosError;

        // Don't retry on client errors (4xx)
        if (
          error instanceof AxiosError &&
          error.response?.status &&
          error.response.status < 500
        ) {
          throw this.handleApiError(error);
        }

        if (attempt < this.maxRetries) {
          const delay: number = this.retryDelay * attempt;
          await this.sleep(delay);
        }
      }
    }

    throw this.handleApiError(lastError!);
  }

  /**
   * Handle and format API errors
   * @param error - Axios error
   */
  private handleApiError(error: AxiosError): ApiErrorResponse {
    const errorResponse: any = error.response?.data;
    return {
      status: error.response?.status || 0,
      message: errorResponse?.message || error.message,
      error: errorResponse?.error || 'Internal Server Error',
    };
  }

  /**
   * Sleep utility for delays
   * @param ms - Milliseconds to sleep
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

/**
 * User API Controller
 * Manages user-related API endpoints
 */
export class UserApiController {
  private readonly apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  /**
   * Get user by ID
   * @param userId - User ID
   */
  public async getUserById(userId: string): Promise<ApiResponse> {
    return this.apiClient.get(`/users/${userId}`);
  }

  /**
   * Create new user
   * @param userData - User data object
   */
  public async createUser(userData: Record<string, any>): Promise<ApiResponse> {
    return this.apiClient.post('/users', userData);
  }

  /**
   * Update user
   * @param userId - User ID
   * @param userData - Updated user data
   */
  public async updateUser(
    userId: string,
    userData: Record<string, any>
  ): Promise<ApiResponse> {
    return this.apiClient.put(`/users/${userId}`, userData);
  }

  /**
   * Delete user
   * @param userId - User ID
   */
  public async deleteUser(userId: string): Promise<ApiResponse> {
    return this.apiClient.delete(`/users/${userId}`);
  }

  /**
   * List all users with pagination
   * @param page - Page number
   * @param limit - Items per page
   */
  public async listUsers(page: number = 1, limit: number = 10): Promise<ApiResponse> {
    return this.apiClient.get('/users', { params: { page, limit } });
  }
}

/**
 * Authentication API Controller
 * Manages authentication-related API endpoints
 */
export class AuthApiController {
  private readonly apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  /**
   * Login user
   * @param email - User email
   * @param password - User password
   */
  public async login(email: string, password: string): Promise<ApiResponse> {
    return this.apiClient.post('/auth/login', { email, password });
  }

  /**
   * Logout user
   */
  public async logout(): Promise<ApiResponse> {
    return this.apiClient.post('/auth/logout', {});
  }

  /**
   * Refresh authentication token
   */
  public async refreshToken(): Promise<ApiResponse> {
    return this.apiClient.post('/auth/refresh', {});
  }

  /**
   * Verify authentication token
   */
  public async verifyToken(): Promise<ApiResponse> {
    return this.apiClient.get('/auth/verify');
  }
}
