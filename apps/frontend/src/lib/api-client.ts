/**
 * API Client - Industry Standard Implementation
 * Following best practices for API integration
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import type {
  ApiResponse,
  ApiError,
  LoginRequest,
  LoginResponse,
  CreateBlogRequest,
  UpdateBlogRequest,
  BlogQueryParams,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  CreateSubcategoryRequest,
  UpdateSubcategoryRequest,
  SubcategoryQueryParams,
} from '@/types/api.types';
import type { Blog, Category, Subcategory } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * API Client Class - Singleton Pattern
 */
class ApiClient {
  private instance: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor - Add auth token
    this.instance.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(this.handleError(error));
      }
    );

    // Response interceptor - Handle errors
    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Get auth token from localStorage
   */
  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  /**
   * Set auth token
   */
  public setToken(token: string): void {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  /**
   * Remove auth token
   */
  public removeToken(): void {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  /**
   * Handle API errors
   */
  private handleError(error: AxiosError<ApiError>): ApiError {
    if (error.response) {
      // Server responded with error
      return {
        statusCode: error.response.status,
        message: error.response.data?.message || 'An error occurred',
        error: error.response.data?.error || 'Error',
      };
    } else if (error.request) {
      // Request made but no response
      return {
        statusCode: 0,
        message: 'No response from server',
        error: 'Network Error',
      };
    } else {
      // Request setup error
      return {
        statusCode: 0,
        message: error.message || 'Request failed',
        error: 'Request Error',
      };
    }
  }

  /**
   * Generic HTTP methods
   */
  public async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.get<T>(url, config);
    return response.data;
  }

  public async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.post<T>(url, data, config);
    return response.data;
  }

  public async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.patch<T>(url, data, config);
    return response.data;
  }

  public async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.delete<T>(url, config);
    return response.data;
  }
}

// Singleton instance
const apiClient = new ApiClient();

/**
 * Authentication API
 */
export const authApi = {
  login: (data: LoginRequest): Promise<LoginResponse> =>
    apiClient.post('/auth/login', data),

  verify: (): Promise<{ valid: boolean; user: any }> =>
    apiClient.get('/auth/verify'),

  getProfile: (): Promise<any> =>
    apiClient.get('/auth/profile'),

  setToken: (token: string): void =>
    apiClient.setToken(token),

  removeToken: (): void =>
    apiClient.removeToken(),
};

/**
 * Blog API
 */
export const blogApi = {
  getAll: (params?: BlogQueryParams): Promise<Blog[]> =>
    apiClient.get('/blogs', { params }),

  getBySlug: (slug: string): Promise<Blog> =>
    apiClient.get(`/blogs/${slug}`),

  getRelated: (slug: string, limit: number = 3): Promise<Blog[]> =>
    apiClient.get(`/blogs/${slug}/related`, { params: { limit } }),

  create: (data: CreateBlogRequest): Promise<Blog> =>
    apiClient.post('/blogs', data),

  update: (id: string, data: UpdateBlogRequest): Promise<Blog> =>
    apiClient.patch(`/blogs/${id}`, data),

  delete: (id: string): Promise<void> =>
    apiClient.delete(`/blogs/${id}`),
};

/**
 * Category API
 */
export const categoryApi = {
  getAll: (): Promise<Category[]> =>
    apiClient.get('/categories'),

  getBySlug: (slug: string): Promise<Category> =>
    apiClient.get(`/categories/${slug}`),

  create: (data: CreateCategoryRequest): Promise<Category> =>
    apiClient.post('/categories', data),

  update: (id: string, data: UpdateCategoryRequest): Promise<Category> =>
    apiClient.patch(`/categories/${id}`, data),

  delete: (id: string): Promise<void> =>
    apiClient.delete(`/categories/${id}`),
};

/**
 * Subcategory API
 */
export const subcategoryApi = {
  getAll: (params?: SubcategoryQueryParams): Promise<Subcategory[]> =>
    apiClient.get('/subcategories', { params }),

  getBySlug: (slug: string): Promise<Subcategory> =>
    apiClient.get(`/subcategories/${slug}`),

  create: (data: CreateSubcategoryRequest): Promise<Subcategory> =>
    apiClient.post('/subcategories', data),

  update: (id: string, data: UpdateSubcategoryRequest): Promise<Subcategory> =>
    apiClient.patch(`/subcategories/${id}`, data),

  delete: (id: string): Promise<void> =>
    apiClient.delete(`/subcategories/${id}`),
};

export default apiClient;

