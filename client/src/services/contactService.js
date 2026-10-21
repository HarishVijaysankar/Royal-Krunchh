import api from './api';

export const contactService = {
  submitContact: (contactData) => api.post('/contact', contactData),
  getContacts: (params = {}) => api.get('/contact', { params }),
  updateContactStatus: (id, status) => api.patch(`/contact/${id}/status`, { status }),
  deleteContact: (id) => api.delete(`/contact/${id}`),
};
