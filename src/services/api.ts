import axios from 'axios';
import { Product, Category, Order, User, Analytics, FilterState } from '../types';

const API = axios.create({
  baseURL: '/api',
});

// Interceptor to attach Auth token
API.interceptors.request.use((config) => {
  const user = localStorage.getItem('thrinex_user');
  if (user) {
    const parsed = JSON.parse(user);
    if (parsed.token) {
      config.headers.Authorization = `Bearer ${parsed.token}`;
    }
  }
  return config;
});

export const authAPI = {
  login: (data: any) => API.post('/auth/login', data),
  register: (data: any) => API.post('/auth/register', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data: any) => API.put('/auth/profile', data),
  getAllUsers: () => API.get('/auth/users'),
};

export const productAPI = {
  getProducts: (filters?: Partial<FilterState>) => API.get<Product[]>('/products', { params: filters }),
  getProductById: (id: string) => API.get<Product>(`/products/${id}`),
  createProduct: (data: Partial<Product>) => API.post<Product>('/products', data),
  updateProduct: (id: string, data: Partial<Product>) => API.put<Product>(`/products/${id}`, data),
  deleteProduct: (id: string) => API.delete(`/products/${id}`),
};

export const categoryAPI = {
  getCategories: () => API.get<Category[]>('/categories'),
  createCategory: (data: Partial<Category>) => API.post<Category>('/categories', data),
  deleteCategory: (id: string) => API.delete(`/categories/${id}`),
};

export const orderAPI = {
  createOrder: (data: any) => API.post<Order>('/orders', data),
  getMyOrders: () => API.get<Order[]>('/orders/myorders'),
  getAllOrders: () => API.get<Order[]>('/orders/admin'),
  updateStatus: (id: string, orderStatus: string) => API.put<Order>(`/orders/${id}/status`, { orderStatus }),
  cancelOrder: (id: string) => API.put<Order>(`/orders/${id}/cancel`),
};

export const analyticsAPI = {
  getAnalytics: () => API.get<Analytics>('/analytics'),
};
