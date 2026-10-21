import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Calendar, ArrowRight, User } from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { blogService } from '../services/blogService';
import { formatDate } from '../utils/formatters';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await blogService.getBlogs();
      setBlogs(res.data || []);
    } catch (err) {
      console.error('Failed to load blogs:', err);
      setError('Unable to load industry guides. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <>
      <SEO
        title="Samosa & Roll Sheet Commercial Guides & Articles"
        description="Practical commercial kitchen guides on selecting sheet dimensions, storage best practices, manual vs machine differences, and oil cost optimization."
      />

      <section className="bg-brand-dark text-white py-16 border-b-4 border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-900/80 border border-amber-700 text-brand-accent font-bold text-xs uppercase tracking-wider">
              Industry Guides & Kitchen Insights
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-xs border border-amber-500/40">
              {blogs.length} Guides Available
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Commercial Samosa & Pastry Knowledge Base
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Practical resources and technical advice to help restaurants, caterers, and food brands optimize yield and frying consistency.
          </p>
        </div>
      </section>

      <section className="py-16 bg-brand-cream min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingSpinner message="Loading articles..." size="lg" />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchBlogs} />
          ) : blogs.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p>No published articles currently available.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="bg-white rounded-3xl border border-amber-100 overflow-hidden shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between group"
                >
                  <div className="relative h-52 overflow-hidden bg-amber-50">
                    <img
                      src={blog.featuredImage || '/images/hero-samosa-banner.jpg'}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = '/images/hero-samosa-banner.jpg';
                      }}
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-brand-dark/90 text-amber-300 font-bold text-xs shadow-md border border-amber-400/30 backdrop-blur-xs">
                        {blog.category || 'Industry Guides'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-brand-muted font-semibold">
                      <span className="flex items-center gap-1 text-amber-800">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        {blog.readTime || '4 min read'}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-brand-charcoal group-hover:text-brand-primary transition-colors line-clamp-2">
                      <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                    </h2>

                    <p className="text-sm text-brand-muted line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="p-6 pt-0 border-t border-amber-50 flex items-center justify-end mt-2">
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-xl border border-amber-200 transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
