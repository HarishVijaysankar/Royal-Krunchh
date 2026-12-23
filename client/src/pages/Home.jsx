import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Award,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Package,
  Layers,
  Sparkles,
  Truck,
  Building2,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import SEO from '../components/SEO';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { productService } from '../services/productService';
import { openWhatsApp, buildProductInquiryMessage } from '../utils/whatsapp';
import heroSamosa from '../assets/heroSamosa';
import royalKrunchhLogo from '../assets/royalKrunchhLogo';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await productService.getProducts();
      setProducts(res.data || []);
    } catch (err) {
      console.error('Failed to load products:', err);
      setError('Unable to load our product catalogue. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleWhatsAppHero = () => {
    openWhatsApp(
      'Hello Royal Krunchh, I am looking for bulk samosa and roll sheets supply for my food business. Please share your wholesale price catalogue.'
    );
  };

  const handleProductWhatsApp = (prod) => {
    openWhatsApp(buildProductInquiryMessage(prod.name, prod.size));
  };

  return (
    <>
      <SEO
        title="Best Samosa Sheets & Roll Sheets for Businesses Across Tamil Nadu"
        description="Royal Krunchh offers premium samosa sheets, samosa patti, veg & chicken roll sheets in various sizes with both manual and machine made. FSSAI-certified quality, supplied in bulk across Tamil Nadu."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-cream via-white to-brand-cream py-16 lg:py-24 border-b border-gray-100">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#14532d_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-brand-primary text-xs sm:text-sm font-bold shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% FSSAI Certified Manufacturer • Karur</span>
              </div>

              {/* Exact H1 */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-[1.15]">
                Best Samosa Sheets & Roll Sheets for Businesses Across Tamil Nadu
              </h1>

              {/* Exact Description */}
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Royal Krunchh offers premium samosa sheets, samosa patti, veg & chicken roll sheets in various sizes with both manual and machine made. FSSAI-certified quality, supplied in bulk to retailers, restaurants and businesses across Tamil Nadu.
              </p>

              {/* Primary Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/bulk-orders"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-base font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Request Wholesale Price</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <button
                  onClick={handleWhatsAppHero}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-base font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  <span>Order on WhatsApp</span>
                </button>
              </div>

              {/* Contact indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-brand-charcoal font-semibold">
                <a
                  href="tel:+919843417540"
                  className="inline-flex items-center gap-2 text-brand-emerald hover:text-brand-primary hover:underline"
                >
                  <img src={royalKrunchhLogo} alt="Royal Krunchh logo" className="w-11 h-10 rounded-lg object-contain bg-white border border-amber-300 shadow-sm shrink-0" />
                  <span>Call Us: 9843417540</span>
                </a>
                <span className="text-gray-300 hidden sm:inline">|</span>
                <a
                  href="mailto:royalkrunchh@gmail.com"
                  className="inline-flex items-center gap-2 text-brand-emerald hover:text-brand-primary hover:underline"
                >
                  <Mail className="w-4 h-4 text-brand-accent" />
                  <span>royalkrunchh@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Card / Visual Banner with Samosa Image & AI Mascot */}
            <div className="lg:col-span-5 relative">
              {/* Floating Ambassador Badge */}
              <div className="absolute -top-5 -right-3 sm:-right-5 z-20 flex items-center gap-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-brand-dark px-3.5 py-2 rounded-2xl shadow-xl border-2 border-white ring-2 ring-amber-300 transform rotate-2 hover:rotate-0 transition-transform">
                <img
                  src="/images/mascot.png"
                  alt="Krunchh Raja Mascot"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div className="text-left">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-amber-950">Brand Ambassador</span>
                  <span className="block text-xs font-black text-brand-dark leading-tight">Krunchh Raja Approved 👑</span>
                </div>
              </div>

              <div className="relative bg-white rounded-3xl overflow-hidden shadow-elevated border border-amber-200/80 group">
                {/* Hero Banner Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-brand-cream">
                  <img
                    src={heroSamosa}
                    alt="Royal Krunchh Golden Crispy Samosas and Fresh Sheets"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Floating badges on image */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-amber-500 text-white font-black text-xs rounded-full shadow-md flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Extra Crispy • Low Oil
                    </span>
                    <span className="px-3 py-1 bg-emerald-600 text-white font-bold text-xs rounded-full shadow-md">
                      FSSAI Certified
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs uppercase font-extrabold tracking-wider text-amber-300">Daily Factory Fresh • Karur</p>
                    <h3 className="text-lg sm:text-xl font-black drop-shadow-md">
                      Restaurant & Commercial Grade Samosa Sheets
                    </h3>
                  </div>
                </div>

                {/* Specs Content */}
                <div className="p-5 sm:p-6 space-y-3.5 bg-gradient-to-b from-white to-brand-cream/30">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
                      <span className="block text-gray-500 font-medium">Types</span>
                      <span className="font-bold text-brand-dark">Manual & Machine</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
                      <span className="block text-gray-500 font-medium">Samosa Sizes</span>
                      <span className="font-bold text-brand-dark">2 Standard Cuts</span>
                      <Link to="/bulk-orders" className="mt-1 inline-block font-bold text-brand-emerald hover:underline">
                        + Customize Size
                      </Link>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
                      <span className="block text-gray-500 font-medium">Roll Sheets</span>
                      <span className="font-bold text-brand-dark">Veg & Chicken Wraps</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
                      <span className="block text-gray-500 font-medium">Shelf Life</span>
                      <span className="font-bold text-brand-dark">6 Months (-18°C)</span>
                    </div>
                  </div>

                  {/* Quick Trust Highlights */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-2.5 rounded-xl bg-brand-primary/10 text-center border border-brand-primary/20">
                      <span className="block text-lg font-black text-brand-primary">5+ Years</span>
                      <span className="text-[10px] font-bold text-brand-dark uppercase">Since 2020 (Karur)</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-100/70 text-center border border-amber-200">
                      <span className="block text-lg font-black text-amber-900">100+</span>
                      <span className="text-[10px] font-bold text-amber-900 uppercase">B2B Food Clients</span>
                    </div>
                  </div>

                  <Link
                    to="/bulk-orders"
                    className="block text-center w-full py-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
                  >
                    Configure Bulk Order Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Business Statistics Section */}
      <section className="bg-brand-dark text-white py-12 border-y border-emerald-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/60">
            <div className="px-4 py-2">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">5+ Years</p>
              <p className="text-sm sm:text-base font-semibold text-gray-200">Industry Manufacturing Experience</p>
              <p className="text-xs text-emerald-400 mt-1">Since 2020 In Karur</p>
            </div>

            <div className="px-4 py-2">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">100+</p>
              <p className="text-sm sm:text-base font-semibold text-gray-200">Satisfied B2B Customers</p>
              <p className="text-xs text-emerald-400 mt-1">Restaurants, Caterers & Bakeries</p>
            </div>

            <div className="px-4 py-2">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">100%</p>
              <p className="text-sm sm:text-base font-semibold text-gray-200">FSSAI Certified Quality</p>
              <p className="text-xs text-emerald-400 mt-1">Hygienic Clean-Room Processing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Royal Krunchh Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
              Engineered for High-Yield Commercial Kitchens
            </h2>
            <p className="text-brand-muted text-base">
              We understand the real-world pressure of commercial frying stations: zero tearing, rapid separation, and uniform crunch that customers remember.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-brand-primary flex items-center justify-center mb-5">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Manual & Machine-Made Options</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Choose artisanal handmade sheets for delicate flakiness or precision automated machine-made sheets for high-speed portion standardization.
              </p>
            </div>

            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-brand-amberDark flex items-center justify-center mb-5">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Ultra-Low Oil Absorption</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Formulated to crisp evenly with minimal oil uptake, reducing commercial frying oil expenses and delivering a light, non-greasy bite.
              </p>
            </div>

            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-brand-primary flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Certified Food Hygiene</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Manufactured in our Karur facility under strict FSSAI compliance, unbleached flour standards, and rigorous touch-free protocols.
              </p>
            </div>

            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-brand-amberDark flex items-center justify-center mb-5">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Effortless Sheet Peeling</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Micro-dusted with food-grade cornstarch to ensure smooth, non-stick peeling without corner rips or kitchen wastage during busy prep hours.
              </p>
            </div>

            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-brand-primary flex items-center justify-center mb-5">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Direct Factory Dispatch</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Strategically situated in Karur, Tamil Nadu, enabling expedited dispatch to Coimbatore, Madurai, Trichy, Salem, Chennai, and South India.
              </p>
            </div>

            <div className="bg-brand-cream/60 border border-gray-200/80 rounded-2xl p-7 hover:shadow-soft transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-brand-amberDark flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">Dedicated B2B Support</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Personalized wholesale relationship managers, custom dimension cutting for bulk buyers, and reliable recurring supply schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Krunchh Raja - Brand Ambassador Spotlight Section */}
      <section className="py-16 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-white relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-black/10 blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/25 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Mascot Portrait Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border-4 border-amber-300">
                    <img
                      src="/images/mascot.png"
                      alt="Krunchh Raja - Official Brand Ambassador"
                      className="w-64 sm:w-80 h-auto rounded-2xl object-contain drop-shadow-md mx-auto transform group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="mt-3 text-center bg-brand-cream/80 py-2 px-3 rounded-xl border border-amber-200">
                      <span className="block text-xs font-black uppercase tracking-wider text-amber-900">Official Brand Mascot</span>
                      <h4 className="text-base font-extrabold text-brand-dark">Krunchh Raja 👑</h4>
                      <p className="text-[11px] text-amber-800 font-semibold">Chief Quality & Crunch Officer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ambassador Message & Royal Promise */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Meet Our Brand Ambassador</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-sm">
                  "Every Sheet Fit for Royalty — Crisp, Flaky & Pure!"
                </h2>

                <p className="text-base sm:text-lg text-amber-50 leading-relaxed">
                  Say hello to <strong className="text-white">Krunchh Raja</strong> — the crowned face of Royal Krunchh! Inspired by Karur’s culinary heritage and powered by modern food science, Krunchh Raja guarantees that every samosa sheet and roll sheet leaving our facility meets royal standards of crunchiness, zero tearing, and ultra-low oil absorption.
                </p>

                {/* 3 Royal Guarantees */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 border border-white/20 text-center sm:text-left">
                    <span className="block text-xl mb-1">👑</span>
                    <h5 className="font-extrabold text-sm text-white">Royal Crispiness</h5>
                    <p className="text-xs text-amber-100 mt-0.5">Golden blistering that stays crunchy for hours.</p>
                  </div>

                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 border border-white/20 text-center sm:text-left">
                    <span className="block text-xl mb-1">✨</span>
                    <h5 className="font-extrabold text-sm text-white">Zero Rip Peeling</h5>
                    <p className="text-xs text-amber-100 mt-0.5">Easy non-stick sheet separation in rush hour.</p>
                  </div>

                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 border border-white/20 text-center sm:text-left">
                    <span className="block text-xl mb-1">🛡️</span>
                    <h5 className="font-extrabold text-sm text-white">100% Certified</h5>
                    <p className="text-xs text-amber-100 mt-0.5">FSSAI approved, hygienic touch-free production.</p>
                  </div>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link
                    to="/bulk-orders"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-brand-dark hover:bg-amber-100 font-extrabold text-sm shadow-xl transition-all"
                  >
                    <span>Request Wholesale Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={handleWhatsAppHero}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition-all"
                  >
                    <span>Chat with Krunchh Raja on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase (Dynamically from MongoDB) */}
      <section className="py-20 bg-brand-cream/50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Product Range
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal mt-2">
                Commercial Samosa & Roll Sheet Catalogue
              </h2>
              <p className="text-brand-muted text-sm sm:text-base mt-1">
                Precision-cut dimensions engineered for commercial fryers, kiosks, and food catering.
              </p>
            </div>

            <Link
              to="/products"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-brand-primary hover:text-brand-emerald font-bold text-sm"
            >
              <span>View All Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading products from database..." />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchProducts} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between group"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-brand-primary border border-emerald-200">
                        {product.category}
                      </span>
                      <span className="text-xs font-bold text-gray-500">
                        Karur Factory Fresh
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-brand-charcoal group-hover:text-brand-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-brand-muted mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-medium">Sheet Dimension:</span>
                        <span className="font-bold text-brand-dark bg-gray-100 px-2.5 py-1 rounded-md">
                          {product.size}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-medium">Recommended For:</span>
                        <span className="font-semibold text-brand-emerald text-right">
                          {product.bestFor}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/bulk-orders"
                        className="text-center py-2.5 px-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs font-bold transition-colors"
                      >
                        Enquire Bulk
                      </Link>
                      <button
                        onClick={() => handleProductWhatsApp(product)}
                        className="text-center py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold transition-colors"
                      >
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Minimum Order Quantity (MOQ) & Supply Logistics Highlight */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-cream to-white rounded-3xl p-8 sm:p-12 border border-brand-creamDark shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-amberDark bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Wholesale Procurement
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-charcoal">
                  Flexible Minimum Order Quantities for Growing Businesses
                </h3>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  Whether you run a standalone quick-service tea counter in Karur or supply frozen packaged snacks to supermarkets across Chennai and Bangalore, our wholesale supply tiers fit your operational volume.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-200">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-brand-charcoal">Karur & District Deliveries</h4>
                      <p className="text-xs text-gray-500 mt-0.5">MOQ starts at 50 packs with same-day dispatch option.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-200">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-brand-charcoal">Tamil Nadu & South India</h4>
                      <p className="text-xs text-gray-500 mt-0.5">MOQ 100–200 packs via insured cold-chain logistics.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center lg:text-right space-y-3">
                <Link
                  to="/bulk-orders"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-primary hover:bg-brand-emerald text-white font-bold text-base shadow-lg transition-all"
                >
                  <span>Request Wholesale Pricing</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <p className="text-xs text-gray-500">
                  Custom sizes & sample test packs available upon request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Centers & Supply Network Section */}
      <section className="py-20 bg-brand-cream/60 border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-amber-100 px-3.5 py-1.5 rounded-full border border-amber-300">
              Supply Network & Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              Our Centers & Wholesale Supply Network
            </h2>
            <p className="text-brand-muted text-base">
              Supplying daily fresh, crisp samosa sheets and roll sheets across commercial centers in Tamil Nadu and Kerala with reliable cold-chain delivery.
            </p>
          </div>

          {/* Centers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
            {[
              { name: 'Karur', tag: 'HQ & Plant', note: 'Daily Fresh Dispatch', isHq: true },
              { name: 'Ganapathy', tag: 'Coimbatore Hub', note: 'Fast Daily Route' },
              { name: 'Tirupur', tag: 'Textile Hub', note: 'Caterers & Bakeries' },
              { name: 'Erode', tag: 'Central TN', note: 'Daily Supply' },
              { name: 'Salem', tag: 'Kongu Hub', note: 'Wholesale Depot' },
              { name: 'Hosur', tag: 'Industrial Hub', note: 'Bangalore Border' },
              { name: 'Trichy', tag: 'Delta Gateway', note: 'Bulk Catering' },
              { name: 'Tanjore', tag: 'Delta Region', note: 'Hotels & Messes' },
              { name: 'Madurai', tag: 'South TN', note: 'Commercial Route' },
              { name: 'Palakkad', tag: 'Kerala Hub', note: 'Direct Interstate' },
              { name: 'Kozhikode', tag: 'Malabar Hub', note: 'Roll & Samosa' },
              { name: 'Chennai & BLR', tag: 'Express Cargo', note: 'Cold-Chain Next Day' },
            ].map((center, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-4 text-center border transition-all ${
                  center.isHq
                    ? 'bg-gradient-to-b from-amber-50 to-amber-100/80 border-amber-400 shadow-md ring-2 ring-amber-300/50'
                    : 'bg-white hover:bg-amber-50/50 border-amber-200/80 hover:border-amber-300 hover:shadow-soft'
                }`}
              >
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-brand-primary mb-2">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className="font-extrabold text-base text-brand-dark">{center.name}</h4>
                <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                  center.isHq ? 'bg-brand-primary text-white' : 'bg-amber-100 text-brand-dark'
                }`}>
                  {center.tag}
                </span>
                <p className="text-[11px] text-gray-500 mt-1.5">{center.note}</p>
              </div>
            ))}
          </div>

          {/* Quick Hub Logistics Bar */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-amber-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-brand-primary flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-lg text-brand-dark">
                  Need Samosa Sheets Delivered to Your City or Kitchen?
                </h4>
                <p className="text-sm text-brand-muted">
                  We service hotels, bakeries, tea shops, and caterers across South India. Get wholesale pricing for your district.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <Link
                to="/bulk-orders"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-sm font-bold shadow transition-all"
              >
                <span>Check Your Route</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Banner CTA */}
      <section className="bg-brand-primary py-16 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Upgrade Your Samosa & Roll Sheet Consistency?
          </h2>
          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto">
            Get factory-direct pricing, guaranteed batch consistency, and dedicated wholesale support from Karur’s premier sheet manufacturer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/bulk-orders"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-accent hover:bg-amber-400 text-brand-dark font-extrabold text-base shadow-xl transition-all"
            >
              Submit Bulk Enquiry Now
            </Link>

            <button
              onClick={handleWhatsAppHero}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base transition-all"
            >
              Chat on WhatsApp: 9843417540
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
