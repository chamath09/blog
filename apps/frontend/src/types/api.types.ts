/**
 * API Response Types - Industry Standard
 * Following REST API best practices
 */

// Base API Response
export interface ApiResponse<T = any> {
  data?: T;
  message?: string;
  error?: string;
  statusCode?: number;
}

// Pagination
export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Authentication
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  admin: {
    id: string;
    email: string;
    name: string | null;
  };
}

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
}

// Blog API Types
export interface CreateBlogRequest {
  title: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  categoryId: string;
  subcategoryId?: string;
  tags?: string[];
  author?: string;
  published?: boolean;
  featured?: boolean;
}

export interface UpdateBlogRequest extends Partial<CreateBlogRequest> {}

export interface BlogQueryParams {
  published?: boolean;
  featured?: boolean;
  categoryId?: string;
  subcategoryId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// Category API Types
export interface CreateCategoryRequest {
  name: string;
  description?: string;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {}

// Subcategory API Types
export interface CreateSubcategoryRequest {
  name: string;
  description?: string;
  categoryId: string;
}

export interface UpdateSubcategoryRequest extends Partial<CreateSubcategoryRequest> {}

export interface SubcategoryQueryParams {
  categoryId?: string;
}

// Error Response
export interface ApiError {
  statusCode: number;
  message: string | string[];
  error: string;
  timestamp?: string;
  path?: string;
}

// Request Config
export interface ApiRequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  timeout?: number;
}

