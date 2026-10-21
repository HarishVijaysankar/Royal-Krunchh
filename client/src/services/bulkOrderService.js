import api from './api';

export const bulkOrderService = {
  createBulkOrder: (orderData) => api.post('/bulk-orders', orderData),
  getBulkOrders: (params = {}) => api.get('/bulk-orders', { params }),
  getBulkOrderById: (id) => api.get(`/bulk-orders/${id}`),
  updateOrderStatus: (id, updateData) => api.patch(`/bulk-orders/${id}/status`, updateData),
  deleteBulkOrder: (id) => api.delete(`/bulk-orders/${id}`),
};
