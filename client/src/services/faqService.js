import api from './api';

export const faqService = {
  getFaqs: (params = {}) => api.get('/faqs', { params }),
  createFaq: (faqData) => api.post('/faqs', faqData),
  updateFaq: (id, faqData) => api.put(`/faqs/${id}`, faqData),
  deleteFaq: (id) => api.delete(`/faqs/${id}`),
};
