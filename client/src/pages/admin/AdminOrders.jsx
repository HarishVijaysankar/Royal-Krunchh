import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Search,
  Filter,
  Trash2,
  Phone,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  RefreshCw,
} from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { bulkOrderService } from '../../services/bulkOrderService';
import { formatDateTime, getStatusBadgeClass } from '../../utils/formatters';
import { openWhatsApp } from '../../utils/whatsapp';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await bulkOrderService.getBulkOrders({
        status: statusFilter,
        limit: 100,
      });
      setOrders(res.data || []);
    } catch (err) {
      console.error('Failed to load bulk orders:', err);
      setError(err.message || 'Failed to fetch bulk orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await bulkOrderService.updateOrderStatus(orderId, { status: newStatus });
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm('Are you sure you want to permanently delete this bulk order enquiry?')) {
      return;
    }
    try {
      await bulkOrderService.deleteBulkOrder(orderId);
      setOrders((prev) => prev.filter((o) => o._id !== orderId));
    } catch (err) {
      alert(`Failed to delete order: ${err.message}`);
    }
  };

  const handleWhatsApp = (order) => {
    openWhatsApp(
      `Hello ${order.businessName}, this is Royal Krunchh Karur regarding your wholesale request for ${order.quantity} packs of ${order.product}. We are ready to fulfill your order.`
    );
  };

  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase();
    return (
      order.businessName.toLowerCase().includes(q) ||
      order.phone.includes(q) ||
      order.address.toLowerCase().includes(q) ||
      order.product.toLowerCase().includes(q)
    );
  });

  const statuses = ['all', 'new', 'contacted', 'processing', 'completed', 'cancelled'];

  return (
    <div className="space-y-6">
      {/* Title & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-charcoal">
            Bulk Order Wholesale Enquiries
          </h1>
          <p className="text-xs text-brand-muted mt-1">
            Manage inbound B2B customer leads, update processing status, and coordinate dispatch.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh List
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search business, phone, product..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-200/90 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner message="Loading bulk orders..." size="lg" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchOrders} />
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No bulk orders found matching your filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-gray-50/80 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                <tr>
                  <th className="py-3.5 px-4">Business & Address</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Product Specs</th>
                  <th className="py-3.5 px-4">Volume & Method</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-4 px-4 max-w-xs">
                      <p className="font-bold text-brand-charcoal text-sm">{order.businessName}</p>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{order.address}</p>
                      <span className="text-[10px] text-gray-400 block mt-1">
                        {formatDateTime(order.createdAt)}
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${order.phone}`}
                          className="font-bold text-brand-primary hover:underline"
                        >
                          {order.phone}
                        </a>
                        <button
                          onClick={() => handleWhatsApp(order)}
                          className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg"
                          title="WhatsApp chat"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="font-bold text-brand-dark block">{order.product}</span>
                      <span className="text-xs text-brand-emerald font-extrabold">
                        {order.quantity} packs
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="text-xs text-gray-800">{order.makingMethod}</p>
                      <span className="text-[10px] text-gray-500 font-semibold">
                        Frequency: {order.frequency}
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border focus:outline-none ${getStatusBadgeClass(
                          order.status
                        )}`}
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="processing">processing</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(order._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
