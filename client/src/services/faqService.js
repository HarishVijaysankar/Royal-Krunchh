import api, { isApiConfigured } from './api';
import { fallbackFaqs } from '../data/fallbackData';

const fallbackResponse = (data) => ({ success: true, data, fallback: true });

export const faqService = {
  getFaqs: async (params = {}) => {
    const isAdminRequest = params?.all === 'true' || params?.all === true;
    if (!isAdminRequest && !isApiConfigured) return fallbackResponse(fallbackFaqs);
    try {
      const res = await api.get('/faqs', { params });
      if (!isAdminRequest && (!Array.isArray(res.data) || res.data.length === 0)) return fallbackResponse(fallbackFaqs);
      return res;
    } catch (error) {
      if (isAdminRequest) throw error;
      return fallbackResponse(fallbackFaqs);
    }
  },
  createFaq: (data) => api.post('/faqs', data),
  updateFaq: (id, data) => api.put(`/faqs/${id}`, data),
  deleteFaq: (id) => api.delete(`/faqs/${id}`),
};
