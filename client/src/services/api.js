import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const API_BASE_URL = configuredApiUrl || 'http://localhost:5000/api';

// In production a missing/localhost VITE_API_URL means no live backend is
// connected yet. Public pages then use bundled fallback content immediately
// instead of making every visitor's browser call their own localhost.
export const isApiConfigured = import.meta.env.DEV
  ? true
  : Boolean(configuredApiUrl && !/localhost|127\.0\.0\.1/.test(configuredApiUrl));

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor to attach JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('royal_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to format errors
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Expired/invalid admin session: clear it and return to the login page
    // (but never redirect-loop on the login request itself).
    if (
      error.response?.status === 401 &&
      window.location.pathname.startsWith('/admin') &&
      window.location.pathname !== '/admin/login'
    ) {
      localStorage.removeItem('royal_admin_token');
      localStorage.removeItem('royal_admin_user');
      window.location.replace('/admin/login');
    }
    const customError = {
      message:
        error.response?.data?.message ||
        error.message ||
        'An unexpected network error occurred. Please try again.',
      errors: error.response?.data?.errors || [],
      status: error.response?.status,
    };
    return Promise.reject(customError);
  }
);

export default api;
