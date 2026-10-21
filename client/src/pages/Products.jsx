import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Package,
  Layers,
  Check,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { productService } from '../services/productService';
import { openWhatsApp, buildProductInquiryMessage } from '../utils/whatsapp';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [searchParams] = useSearchParams();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await productService.getProducts();
      setProducts(res.data || []);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setError('Unable to load product catalogue. Please check connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const categories = ['All', 'Samosa Sheets', 'Roll Sheets'];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory =
      selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.bestFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.size.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsApp = (product) => {
    openWhatsApp(buildProductInquiryMessage(product.name, product.size));
  };

  return (
    <>
      <SEO
        title="Wholesale Samosa Sheets & Roll Sheets Catalogue"
        description="Browse all sizes of commercial samosa sheets and roll sheets by Royal Krunchh Karur. Standard, Large, Regular, Mini samosa patti and veg/chicken roll sheets."
      />

      {/* Hero Header */}
      <section className="bg-brand-dark text-white py-16 border-b-4 border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-700 text-brand-accent font-bold text-xs uppercase tracking-wider">
            B2B Commercial Product Range
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Premium Samosa & Roll Sheets
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Available in both Manual (Hand-made) and Machine-made options. Engineered for ultra-low oil uptake and crisp durability.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 lg:py-16 bg-brand-cream/50 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filter and Search Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-brand-primary text-white shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200 text-brand-charcoal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search size, cut, or usage..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary bg-brand-cream/30"
              />
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <LoadingSpinner message="Loading products from database..." size="lg" />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchProducts} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title="No products match your criteria"
              description="Try adjusting your search query or selecting a different category."
              action={
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-brand-primary text-white text-xs font-bold"
                >
                  Reset Filters
                </button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-3xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between"
                >
                  <div className="p-7 space-y-5">
                    {/* Header meta */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-brand-primary border border-emerald-200">
                        {product.category}
                      </span>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50/60 px-2.5 py-0.5 rounded-md">
                        Manual & Machine Available
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-bold text-brand-charcoal">
                        {product.name}
                      </h3>
                      <p className="text-sm text-brand-muted mt-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Specs Card */}
                    <div className="bg-brand-cream p-4 rounded-2xl border border-brand-creamDark space-y-2.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-500 font-semibold">Standard Cut:</span>
                        <span className="font-extrabold text-brand-dark bg-white px-2.5 py-1 rounded-md shadow-xs border border-gray-200">
                          {product.size}
                        </span>
                      </div>
                      <div className="flex items-start justify-between text-xs sm:text-sm pt-1 border-t border-gray-200/60">
                        <span className="text-gray-500 font-semibold shrink-0">Best For:</span>
                        <span className="font-bold text-brand-emerald text-right ml-2">
                          {product.bestFor}
                        </span>
                      </div>
                    </div>

                    {/* Features checklist */}
                    <div className="space-y-1.5 text-xs text-brand-charcoal font-medium">
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Consistent thickness & easy peel separation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>6-month deep freeze stability (-18°C)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>FSSAI Certified unbleached dough composition</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-7 pt-0 space-y-2">
                    <Link
                      to={`/bulk-orders?product=${encodeURIComponent(product.category === 'Samosa Sheets' ? 'Samosa Sheets' : 'Veg Roll Sheets')}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs sm:text-sm font-bold shadow transition-all"
                    >
                      <span>Request Wholesale Supply</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleWhatsApp(product)}
                      className="w-full py-2.5 rounded-xl border border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors"
                    >
                      WhatsApp Direct Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Custom Size Banner */}
          <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-amberDark bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Custom Manufacturing
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-charcoal">
                Need a Custom Size or Thickness for Your Machinery?
              </h3>
              <p className="text-sm text-brand-muted max-w-2xl">
                We manufacture custom-dimension patti sheets for automated packaging lines, export shipments, and specialty frozen food manufacturers.
              </p>
            </div>

            <Link
              to="/bulk-orders?product=Custom%20Size"
              className="shrink-0 px-6 py-3.5 rounded-xl bg-brand-dark hover:bg-brand-primary text-white font-bold text-sm shadow transition-colors"
            >
              Order Custom Cut Sheets →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
