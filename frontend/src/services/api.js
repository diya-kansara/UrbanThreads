import axios from 'axios';
import { API_URL } from '../config/config';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

export const authAPI = {
  register:      (data)  => api.post('/auth/register', data),
  login:         (data)  => api.post('/auth/login', data),
  getMe:         ()      => api.get('/auth/me'),
  updateProfile: (data)  => api.put('/auth/profile', data),
};

export const productsAPI = {
  getAll:    (params) => api.get('/products', { params }),
  getById:   (id)     => api.get(`/products/${id}`),
  getRelated:(id)     => api.get(`/products/${id}/related`),
  create:    (data)   => api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update:    (id, data) => api.put(`/products/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete:    (id)     => api.delete(`/products/${id}`),
};

export const ordersAPI = {
  create:       (data) => api.post('/orders', data),
  getMyOrders:  ()     => api.get('/orders/myorders'),
  getById:      (id)   => api.get(`/orders/${id}`),
  getAll:       ()     => api.get('/orders'),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { orderStatus: status }),
};

export const usersAPI = {
  getAll:  ()         => api.get('/users'),
  getById: (id)       => api.get(`/users/${id}`),
  update:  (id, data) => api.put(`/users/${id}`, data),
  delete:  (id)       => api.delete(`/users/${id}`),
  block:   (id)       => api.put(`/users/${id}/block`),
};

export default api;