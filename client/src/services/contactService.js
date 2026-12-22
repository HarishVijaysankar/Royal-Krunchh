import api, { isApiConfigured } from './api';

export const contactService = {
  submitContact: async (contactData) => {
    if (!isApiConfigured) throw { message: 'Live enquiry database is not connected yet.' };
    return api.post('/contact', contactData);
  },
  getContacts: (params = {}) => api.get('/contact', { params }),
  updateContactStatus: (id, status) => api.patch(`/contact/${id}/status`, { status }),
  deleteContact: (id) => api.delete(`/contact/${id}`),
};
