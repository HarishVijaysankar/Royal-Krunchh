import api, { isApiConfigured } from './api';
import { fallbackBlogs } from '../data/fallbackData';

const fallbackResponse = (data) => ({ success: true, data, fallback: true });

export const blogService = {
  getBlogs: async (params = {}) => {
    const isAdminRequest = params?.all === 'true' || params?.all === true;
    if (!isAdminRequest && !isApiConfigured) return fallbackResponse(fallbackBlogs);
    try {
      const res = await api.get('/blogs', { params });
      if (!isAdminRequest && (!Array.isArray(res.data) || res.data.length === 0)) return fallbackResponse(fallbackBlogs);
      return res;
    } catch (error) {
      if (isAdminRequest) throw error;
      return fallbackResponse(fallbackBlogs);
    }
  },
  getBlogBySlug: async (slug) => {
    const findFallback = () => fallbackBlogs.find((item) => item.slug === slug);
    if (!isApiConfigured && findFallback()) return fallbackResponse(findFallback());
    try { return await api.get(`/blogs/${slug}`); }
    catch (error) { if (findFallback()) return fallbackResponse(findFallback()); throw error; }
  },
  createBlog: (data) => api.post('/blogs', data),
  updateBlog: (id, data) => api.put(`/blogs/${id}`, data),
  deleteBlog: (id) => api.delete(`/blogs/${id}`),
};
