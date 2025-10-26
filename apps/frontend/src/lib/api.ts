import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API functions
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  verify: () => api.get('/auth/verify'),
  getProfile: () => api.get('/auth/profile'),
};

export const blogAPI = {
  getAll: (params?: any) => api.get('/blogs', { params }),
  getBySlug: (slug: string) => api.get(`/blogs/${slug}`),
  getRelated: (slug: string, limit?: number) =>
    api.get(`/blogs/${slug}/related`, { params: { limit } }),
  create: (data: any) => api.post('/blogs', data),
  update: (id: string, data: any) => api.patch(`/blogs/${id}`, data),
  delete: (id: string) => api.delete(`/blogs/${id}`),
};

export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getBySlug: (slug: string) => api.get(`/categories/${slug}`),
  create: (data: any) => api.post('/categories', data),
  update: (id: string, data: any) => api.patch(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
};

export const subcategoryAPI = {
  getAll: (categoryId?: string) =>
    api.get('/subcategories', { params: { categoryId } }),
  getBySlug: (slug: string) => api.get(`/subcategories/${slug}`),
  create: (data: any) => api.post('/subcategories', data),
  update: (id: string, data: any) => api.patch(`/subcategories/${id}`, data),
  delete: (id: string) => api.delete(`/subcategories/${id}`),
};

