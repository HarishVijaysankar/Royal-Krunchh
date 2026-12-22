import api, { isApiConfigured } from './api';

export const bulkOrderService = {
  createBulkOrder: async (orderData) => {
    if (!isApiConfigured) throw { message: 'Live enquiry database is not connected yet.' };
    return api.post('/bulk-orders', orderData);
  },
  getBulkOrders: (params = {}) => api.get('/bulk-orders', { params }),
  getBulkOrderById: (id) => api.get(`/bulk-orders/${id}`),
  updateOrderStatus: (id, updateData) => api.patch(`/bulk-orders/${id}/status`, updateData),
  deleteBulkOrder: (id) => api.delete(`/bulk-orders/${id}`),
};
