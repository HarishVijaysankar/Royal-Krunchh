import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, ShieldCheck, ChevronRight, Instagram, Facebook } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Bulk Orders', path: '/bulk-orders', highlight: true },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'FAQ', path: '/faq' },
  ];

  const handleWhatsAppQuickChat = () => {
    openWhatsApp('Hello Royal Krunchh, I would like to request your wholesale price list for samosa and roll sheets.');
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-brand-dark text-white text-xs py-2 px-4 border-b border-emerald-950/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded-full font-bold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" /> FSSAI Certified
            </span>
            <span className="text-gray-300">
              Fresh Daily Samosa & Roll Sheet Manufacturer | Karur, Tamil Nadu
            </span>
          </div>

          <div className="flex items-center gap-4 text-gray-300 text-[11px] sm:text-xs">
            <a
              href="tel:+919843417540"
              className="flex items-center gap-1 hover:text-brand-accent transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-brand-accent" /> +91 98434 17540
            </a>
            <span className="text-amber-800">|</span>
            <a
              href="mailto:royalkrunchh@gmail.com"
              className="hover:text-brand-accent transition-colors hidden md:inline"
            >
              royalkrunchh@gmail.com
            </a>
            <span className="text-amber-800 hidden sm:inline">|</span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com/royalkrunchh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-accent text-amber-200 transition-colors p-0.5"
                title="Follow on Instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com/royalkrunchh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-accent text-amber-200 transition-colors p-0.5"
                title="Follow on Facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with Mascot */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/images/mascot.png"
                  alt="Royal Krunchh King Mascot"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover bg-amber-50 shadow-md border-2 border-amber-300 p-0.5 group-hover:scale-105 transition-transform"
                />
                <span className="absolute -bottom-1 -right-1 bg-brand-primary text-white text-[9px] font-black px-1.5 py-0.2 rounded-full border border-white shadow-xs">
                  AI
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-brand-dark leading-none">
                  ROYAL <span className="text-[#a81c24]">KRUNCHH</span>
                </span>
                <span className="text-[10px] tracking-wider text-amber-700 font-bold uppercase mt-1">
                  Quality You Can Trust • Karur
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-brand-primary bg-emerald-50/80 font-bold'
                        : 'text-brand-charcoal/80 hover:text-brand-primary hover:bg-gray-50'
                    } ${link.highlight ? 'text-brand-primary' : ''}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={handleWhatsAppQuickChat}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-emerald-600/30 text-emerald-800 bg-emerald-50/50 hover:bg-emerald-100/70 text-xs font-bold transition-all"
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                WhatsApp
              </button>

              <Link
                to="/bulk-orders"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                Request Wholesale Price
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={handleWhatsAppQuickChat}
                className="p-2 text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100"
                aria-label="WhatsApp enquiry"
              >
                <MessageSquare className="w-5 h-5" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-brand-charcoal hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-2 animate-fadeIn shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                  location.pathname === link.path
                    ? 'bg-emerald-50 text-brand-primary font-bold'
                    : 'text-brand-charcoal hover:bg-gray-50'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            ))}

            {/* Mobile Mascot & CTAs */}
            <div className="pt-3 border-t border-gray-100 flex items-center gap-3 p-3 bg-amber-50/70 rounded-2xl border border-amber-200">
              <img
                src="/images/mascot.png"
                alt="Royal Krunchh Ambassador"
                className="w-12 h-12 rounded-xl object-cover bg-white shadow-sm border border-amber-300"
              />
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold text-brand-primary tracking-wider">Meet Krunchh Raja</span>
                <p className="text-xs font-extrabold text-brand-dark">Our AI Brand Ambassador</p>
                <p className="text-[11px] text-gray-500">Guaranteed Crispy Quality • Karur</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/bulk-orders"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-brand-primary text-white font-bold text-sm shadow-md"
              >
                Request Wholesale Price
              </Link>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppQuickChat();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-emerald-600 bg-emerald-50 text-emerald-800 font-bold text-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                Order on WhatsApp (9843417540)
              </button>

              <div className="pt-2 flex items-center justify-center gap-6 text-brand-charcoal text-xs font-semibold">
                <a
                  href="https://instagram.com/royalkrunchh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-amber-800 hover:text-brand-primary"
                >
                  <Instagram className="w-4 h-4 text-brand-primary" />
                  <span>Instagram</span>
                </a>
                <span className="text-gray-300">•</span>
                <a
                  href="https://facebook.com/royalkrunchh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-amber-800 hover:text-brand-primary"
                >
                  <Facebook className="w-4 h-4 text-brand-primary" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
