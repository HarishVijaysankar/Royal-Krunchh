import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Package,
  Mail,
  FileText,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Phone,
  MessageSquare,
} from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { bulkOrderService } from '../../services/bulkOrderService';
import { contactService } from '../../services/contactService';
import { productService } from '../../services/productService';
import { blogService } from '../../services/blogService';
import { formatDate, formatDateTime, getStatusBadgeClass } from '../../utils/formatters';
import { openWhatsApp } from '../../utils/whatsapp';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    newOrders: 0,
    totalOrders: 0,
    contacts: 0,
    blogs: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Concurrent fetch of all management data
      const [ordersRes, contactsRes, productsRes, blogsRes] = await Promise.all([
        bulkOrderService.getBulkOrders({ limit: 10 }),
        contactService.getContacts({ limit: 10 }),
        productService.getProducts({ all: 'true' }),
        blogService.getBlogs({ all: 'true' }),
      ]);

      const orders = ordersRes.data || [];
      const newOrdersCount = orders.filter((o) => o.status === 'new').length;

      setStats({
        products: productsRes.data ? productsRes.data.length : 0,
        newOrders: newOrdersCount,
        totalOrders: ordersRes.total || orders.length,
        contacts: contactsRes.total || (contactsRes.data ? contactsRes.data.length : 0),
        blogs: blogsRes.data ? blogsRes.data.length : 0,
      });

      setRecentOrders(orders.slice(0, 6));
      setRecentContacts((contactsRes.data || []).slice(0, 5));
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError(err.message || 'Unable to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await bulkOrderService.updateOrderStatus(orderId, { status: newStatus });
      setRecentOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    }
  };

  const handleWhatsAppContact = (order) => {
    openWhatsApp(
      `Hello ${order.businessName}, this is Royal Krunchh regarding your wholesale enquiry for ${order.quantity} packs of ${order.product}. How can we assist you with delivery?`
    );
  };

  if (loading) {
    return <LoadingSpinner message="Loading admin metrics & recent enquiries..." size="lg" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchDashboardData} />;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-dark to-brand-primary rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-emerald-950/60 px-3 py-1 rounded-full">
            Karur Operations Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">
            Wholesale Lead & Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 mt-1">
            Real-time B2B bulk orders and contact enquiries from restaurants & caterers.
          </p>
        </div>

        <Link
          to="/admin/orders"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-accent hover:bg-amber-400 text-brand-dark font-extrabold text-xs sm:text-sm shadow transition-all"
        >
          <span>Manage Bulk Orders</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Products */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Total Products
            </p>
            <h3 className="text-3xl font-extrabold text-brand-charcoal mt-1">
              {stats.products}
            </h3>
            <Link
              to="/admin/products"
              className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1 mt-2"
            >
              <span>View catalog</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-brand-primary flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* New Bulk Enquiries */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              New Bulk Enquiries
            </p>
            <h3 className="text-3xl font-extrabold text-emerald-600 mt-1">
              {stats.newOrders}
            </h3>
            <p className="text-xs text-gray-400 mt-2">
              {stats.totalOrders} total recorded
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <ShoppingCart className="w-6 h-6" />
          </div>
        </div>

        {/* Contact Enquiries */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Contact Enquiries
            </p>
            <h3 className="text-3xl font-extrabold text-brand-charcoal mt-1">
              {stats.contacts}
            </h3>
            <Link
              to="/admin/contacts"
              className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1 mt-2"
            >
              <span>View messages</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-brand-amberDark flex items-center justify-center">
            <Mail className="w-6 h-6" />
          </div>
        </div>

        {/* Published Blogs */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Published Blogs
            </p>
            <h3 className="text-3xl font-extrabold text-brand-charcoal mt-1">
              {stats.blogs}
            </h3>
            <Link
              to="/admin/blogs"
              className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1 mt-2"
            >
              <span>Manage articles</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Bulk Orders Section */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-brand-charcoal">
              Recent Bulk Order Enquiries
            </h2>
            <p className="text-xs text-brand-muted mt-0.5">
              Live leads generated from the website form.
            </p>
          </div>
          <Link
            to="/admin/orders"
            className="text-xs font-bold text-brand-primary hover:text-brand-emerald inline-flex items-center gap-1"
          >
            <span>View All Bulk Orders ({stats.totalOrders})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p className="text-sm">No bulk order enquiries received yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-gray-50/80 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                <tr>
                  <th className="py-3 px-4">Business & Date</th>
                  <th className="py-3 px-4">Phone / WhatsApp</th>
                  <th className="py-3 px-4">Product & Quantity</th>
                  <th className="py-3 px-4">Method & Frequency</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {recentOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-4 px-4">
                      <p className="font-bold text-brand-charcoal">{order.businessName}</p>
                      <p className="text-xs text-gray-500">{order.address}</p>
                      <span className="text-[10px] text-gray-400">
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
                          onClick={() => handleWhatsAppContact(order)}
                          className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                          title="Open WhatsApp chat"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="font-bold text-brand-dark">{order.product}</p>
                      <p className="text-xs text-brand-emerald font-semibold">
                        {order.quantity} packs
                      </p>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="text-xs text-gray-800">{order.makingMethod}</p>
                      <span className="text-[10px] text-gray-500">{order.frequency}</span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none ${getStatusBadgeClass(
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
                      <Link
                        to="/admin/orders"
                        className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-bold text-brand-charcoal"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Contact Messages */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-brand-charcoal">
              Recent General Contact Enquiries
            </h2>
            <p className="text-xs text-brand-muted mt-0.5">
              Messages received from the Contact Us page.
            </p>
          </div>
          <Link
            to="/admin/contacts"
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            View All Contacts →
          </Link>
        </div>

        {recentContacts.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            No contact inquiries yet.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentContacts.map((contact) => (
              <div key={contact._id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-brand-charcoal">{contact.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-semibold">
                      {contact.enquiryType}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${getStatusBadgeClass(contact.status)}`}>
                      {contact.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-1">{contact.message}</p>
                  <p className="text-[10px] text-gray-400">
                    Phone: {contact.phone} • {contact.email ? `Email: ${contact.email} • ` : ''}
                    {formatDateTime(contact.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`tel:${contact.phone}`}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call
                  </a>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hello ${contact.name}, this is Royal Krunchh replying to your enquiry regarding ${contact.enquiryType}.`
                      )
                    }
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1 border border-emerald-200"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
