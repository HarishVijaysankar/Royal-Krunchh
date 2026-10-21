import React, { useState, useEffect } from 'react';
import {
  Mail,
  Search,
  Trash2,
  Phone,
  MessageSquare,
  RefreshCw,
} from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { contactService } from '../../services/contactService';
import { formatDateTime, getStatusBadgeClass } from '../../utils/formatters';
import { openWhatsApp } from '../../utils/whatsapp';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await contactService.getContacts({
        status: statusFilter,
        limit: 100,
      });
      setContacts(res.data || []);
    } catch (err) {
      console.error('Failed to load contacts:', err);
      setError(err.message || 'Failed to fetch contact inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await contactService.updateContactStatus(id, newStatus);
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status: newStatus } : c))
      );
    } catch (err) {
      alert(`Error updating status: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message?')) return;
    try {
      await contactService.deleteContact(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(`Error deleting: ${err.message}`);
    }
  };

  const filteredContacts = contacts.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.email && c.email.toLowerCase().includes(q)) ||
      c.message.toLowerCase().includes(q)
    );
  });

  const statuses = ['all', 'new', 'read', 'replied', 'archived'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-charcoal">
            General Contact Inquiries
          </h1>
          <p className="text-xs text-brand-muted mt-1">
            Incoming inquiries from the Contact Us form.
          </p>
        </div>

        <button
          onClick={fetchContacts}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl text-xs font-bold text-gray-700 shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                statusFilter === st
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, phone, message..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner message="Loading messages..." size="lg" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchContacts} />
        ) : filteredContacts.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No contact inquiries found.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredContacts.map((contact) => (
              <div key={contact._id} className="p-6 space-y-3 hover:bg-gray-50/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-brand-charcoal text-base">
                      {contact.name}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-brand-primary font-bold border border-emerald-200">
                      {contact.enquiryType}
                    </span>
                    <select
                      value={contact.status}
                      onChange={(e) => handleStatusChange(contact._id, e.target.value)}
                      className={`text-xs font-bold px-2 py-0.5 rounded border focus:outline-none ${getStatusBadgeClass(
                        contact.status
                      )}`}
                    >
                      <option value="new">new</option>
                      <option value="read">read</option>
                      <option value="replied">replied</option>
                      <option value="archived">archived</option>
                    </select>
                  </div>

                  <span className="text-xs text-gray-400">
                    {formatDateTime(contact.createdAt)}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-brand-cream/60 border border-brand-creamDark text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {contact.message}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <div className="flex items-center gap-4 text-gray-600 font-medium">
                    <span>
                      Phone: <a href={`tel:${contact.phone}`} className="font-bold text-brand-primary hover:underline">{contact.phone}</a>
                    </span>
                    {contact.email && (
                      <span>
                        Email: <a href={`mailto:${contact.email}`} className="text-brand-charcoal hover:underline">{contact.email}</a>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        openWhatsApp(
                          `Hello ${contact.name}, this is Royal Krunchh Karur following up on your ${contact.enquiryType}.`
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                    </button>

                    <button
                      onClick={() => handleDelete(contact._id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminContacts;
