import api, { isApiConfigured } from './api';
import { fallbackProducts } from '../data/fallbackData';

const fallbackResponse = (data) => ({ success: true, data, fallback: true });

export const productService = {
  getProducts: async (params = {}) => {
    const isAdminRequest = params?.all === 'true' || params?.all === true;
    if (!isAdminRequest && !isApiConfigured) return fallbackResponse(fallbackProducts);
    try {
      const res = await api.get('/products', { params });
      if (!isAdminRequest && (!Array.isArray(res.data) || res.data.length === 0)) return fallbackResponse(fallbackProducts);
      return res;
    } catch (error) {
      if (isAdminRequest) throw error;
      return fallbackResponse(fallbackProducts);
    }
  },
  getProductById: (id) => api.get(`/products/${id}`),
  getProductBySlug: async (slug) => {
    const findFallback = () => fallbackProducts.find((item) => item.slug === slug);
    if (!isApiConfigured && findFallback()) return fallbackResponse(findFallback());
    try { return await api.get(`/products/slug/${slug}`); }
    catch (error) { if (findFallback()) return fallbackResponse(findFallback()); throw error; }
  },
  createProduct: (data) => api.post('/products', data),
  updateProduct: (id, data) => api.put(`/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/products/${id}`),
};
