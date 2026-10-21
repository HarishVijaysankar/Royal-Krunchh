import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  ChevronDown,
  Search,
  MessageSquare,
  Phone,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { faqService } from '../services/faqService';
import { openWhatsApp } from '../utils/whatsapp';

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openIndex, setOpenIndex] = useState(0); // first item open by default
  const [searchQuery, setSearchQuery] = useState('');

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await faqService.getFaqs();
      setFaqs(res.data || []);
    } catch (err) {
      console.error('Failed to load FAQs:', err);
      setError('Unable to load FAQs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (faq.category && faq.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <SEO
        title="Frequently Asked Questions (FAQ) | Samosa & Roll Sheets"
        description="Common questions about manual vs machine-made samosa sheets, sizes, custom manufacturing, shelf life, FSSAI certification, and bulk orders."
      />

      <section className="bg-brand-dark text-white py-16 border-b-4 border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-700 text-brand-accent font-bold text-xs uppercase tracking-wider">
            Wholesale Assistance
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Everything you need to know about our samosa sheets, roll sheets, sizing, storage, and wholesale procurement.
          </p>
        </div>
      </section>

      <section className="py-16 bg-brand-cream/40 min-h-[600px]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. machine-made, sizes, MOQ, shelf life)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-xs"
            />
          </div>

          {/* Accordion List */}
          {loading ? (
            <LoadingSpinner message="Loading FAQs..." size="lg" />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchFaqs} />
          ) : filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 p-8">
              <p className="text-gray-500 font-medium">
                No matching answers found for "{searchQuery}".
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-3 text-xs font-bold text-brand-primary underline"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq._id || index}
                    className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-xs transition-all"
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-emerald-50 text-brand-primary flex items-center justify-center font-bold text-xs shrink-0">
                          Q{index + 1}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-brand-charcoal">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-brand-primary' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-gray-100 animate-fadeIn">
                        <p>{faq.answer}</p>
                        {faq.category && (
                          <div className="mt-3">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
                              Category: {faq.category}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick Help Footer CTA */}
          <div className="bg-brand-cream rounded-3xl p-8 border border-brand-creamDark shadow-soft text-center space-y-4">
            <h3 className="text-xl font-bold text-brand-charcoal">
              Still Have Questions Regarding Wholesale Supply?
            </h3>
            <p className="text-sm text-brand-muted max-w-lg mx-auto">
              Our Karur plant managers are ready to discuss sizing, bulk shipping logistics, and custom cutter specifications.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() =>
                  openWhatsApp(
                    'Hello Royal Krunchh, I have a specific question about your samosa/roll sheet wholesale supply.'
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask on WhatsApp: 9843417540</span>
              </button>

              <Link
                to="/bulk-orders"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs sm:text-sm font-bold shadow transition-colors"
              >
                <span>Request Wholesale Price</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
