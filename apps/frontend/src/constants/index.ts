/**
 * Application Constants - Industry Standard
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

// Auth Configuration
export const AUTH_CONFIG = {
  TOKEN_KEY: 'token',
  USER_KEY: 'user',
  TOKEN_EXPIRY_KEY: 'token_expiry',
} as const;

// Route Paths
export const ROUTES = {
  HOME: '/',
  BLOGS: '/blogs',
  BLOG_DETAIL: (slug: string) => `/blog/${slug}`,
  CATEGORIES: '/categories',
  CATEGORY_DETAIL: (slug: string) => `/category/${slug}`,
  SUBCATEGORY_DETAIL: (slug: string) => `/subcategory/${slug}`,
  ADMIN: {
    LOGIN: '/admin/login',
    DASHBOARD: '/admin/dashboard',
    BLOGS: '/admin/blogs',
    BLOG_NEW: '/admin/blogs/new',
    BLOG_EDIT: (id: string) => `/admin/blogs/${id}/edit`,
    CATEGORIES: '/admin/categories',
    CATEGORY_NEW: '/admin/categories/new',
  },
} as const;

// Validation Rules
export const VALIDATION = {
  EMAIL: {
    REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MESSAGE: 'Please enter a valid email address',
  },
  PASSWORD: {
    MIN_LENGTH: 6,
    MESSAGE: 'Password must be at least 6 characters',
  },
  TITLE: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 200,
    MESSAGE: 'Title must be between 3 and 200 characters',
  },
  CONTENT: {
    MIN_LENGTH: 10,
    MESSAGE: 'Content must be at least 10 characters',
  },
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// Toast Messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Login successful!',
    LOGOUT: 'Logged out successfully',
    BLOG_CREATED: 'Blog created successfully!',
    BLOG_UPDATED: 'Blog updated successfully!',
    BLOG_DELETED: 'Blog deleted successfully',
    CATEGORY_CREATED: 'Category created successfully!',
    CATEGORY_DELETED: 'Category deleted successfully',
  },
  ERROR: {
    LOGIN_FAILED: 'Login failed. Please check your credentials.',
    NETWORK_ERROR: 'Network error. Please check your connection.',
    GENERIC: 'Something went wrong. Please try again.',
    UNAUTHORIZED: 'You are not authorized. Please login.',
  },
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'token',
  AUTH_USER: 'auth-storage',
  THEME: 'theme',
} as const;

// Date Formats
export const DATE_FORMATS = {
  FULL: 'MMMM dd, yyyy',
  SHORT: 'MMM dd, yyyy',
  ISO: 'yyyy-MM-dd',
} as const;

