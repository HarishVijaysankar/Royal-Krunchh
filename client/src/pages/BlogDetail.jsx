import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  CheckCircle,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { blogService } from '../services/blogService';
import { formatDate } from '../utils/formatters';
import { openWhatsApp } from '../utils/whatsapp';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await blogService.getBlogBySlug(slug);
        setBlog(res.data);
      } catch (err) {
        console.error('Failed to load blog:', err);
        setError('Article not found or unavailable. Please return to the blog directory.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetail();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24">
        <LoadingSpinner message="Loading article..." size="lg" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="py-24 max-w-xl mx-auto px-4">
        <ErrorMessage message={error || 'Article not found'} />
        <div className="text-center mt-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-brand-primary font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Guides
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={blog.title}
        description={blog.excerpt || 'Commercial samosa sheet and roll sheet industry guide.'}
      />

      {/* Article Header */}
      <section className="bg-brand-dark text-white py-16 lg:py-20 border-b-4 border-brand-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300">
            <span className="px-3 py-1 rounded-full bg-emerald-900 border border-emerald-700 text-brand-accent font-bold">
              {blog.category || 'Industry Guides'}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {formatDate(blog.publishedAt || blog.createdAt)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              {blog.readTime || '4 min read'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {blog.title}
          </h1>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-9 h-9 rounded-full bg-brand-accent text-brand-dark flex items-center justify-center font-bold text-sm">
              RK
            </div>
            <div>
              <p className="text-xs font-bold text-white">{blog.author || 'Royal Krunchh Team'}</p>
              <p className="text-[11px] text-gray-400">Karur Food Manufacturing Advisory</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Article Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-amber-200/80 mb-10 max-h-[440px] bg-brand-cream">
            <img
              src={blog.featuredImage || '/images/hero-samosa-banner.jpg'}
              alt={blog.title}
              className="w-full h-full max-h-[440px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Excerpt Callout */}
          {blog.excerpt && (
            <div className="p-6 rounded-2xl bg-amber-50/70 border-l-4 border-brand-primary mb-10 text-base sm:text-lg text-brand-dark font-medium leading-relaxed">
              {blog.excerpt}
            </div>
          )}

          {/* Formatted Content */}
          <div className="prose prose-emerald max-w-none space-y-6 text-brand-charcoal text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {blog.content}
          </div>

          {/* Bottom Wholesale CTA Card */}
          <div className="mt-16 bg-brand-cream rounded-3xl p-8 sm:p-10 border border-brand-creamDark shadow-soft space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-emerald-100 px-3 py-1 rounded-full">
                Factory Wholesale Supply
              </span>
              <h3 className="text-2xl font-extrabold text-brand-charcoal">
                Need Commercial Sheet Consistency for Your Kitchen?
              </h3>
              <p className="text-sm text-brand-muted max-w-2xl">
                Royal Krunchh supplies FSSAI certified samosa and roll sheets to bakeries, restaurants, caterers, and wholesalers throughout South India.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                to="/bulk-orders"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-sm font-bold shadow transition-all"
              >
                <span>Request Wholesale Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() =>
                  openWhatsApp(
                    `Hello Royal Krunchh, I read your article "${blog.title}" and would like to inquire about bulk supply.`
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-sm font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Enquire via WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
