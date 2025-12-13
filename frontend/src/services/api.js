import axios from 'axios';

// Dynamic API URL based on environment
const API_URL = process.env.NODE_ENV === 'production'
  ? process.env.REACT_APP_API_URL || 'https://your-backend-app.vercel.app'
  : 'http://localhost:3001';

// console.log('API URL:', API_URL); // Debug log

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Important for sending cookies/tokens
});

// Request interceptor to add token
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

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear local storage and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', credentials),
  logout: () => api.post('/api/auth/logout'),
};

// Sweets API
export const sweetsAPI = {
  getAll: () => api.get('/api/sweets'),
  search: (params) => api.get('/api/sweets/search', { params }),
  getById: (id) => api.get(`/api/sweets/${id}`),
  create: (sweetData) => api.post('/api/sweets', sweetData),
  update: (id, sweetData) => api.put(`/api/sweets/${id}`, sweetData),
  delete: (id) => api.delete(`/api/sweets/${id}`),
  purchase: (id) => api.post(`/api/sweets/${id}/purchase`),
  restock: (id, quantity) => api.post(`/api/sweets/${id}/restock`, { quantity }),
};