import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, CheckCircle2, Instagram, Facebook, Truck } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-28 sm:pb-12 border-t-4 border-brand-accent overflow-x-clip w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-amber-950/60">
          {/* Brand Info */}
          <div className="space-y-4 min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <img
                  src="/royal-krunchh-logo.jpg"
                  alt="Royal Krunchh Logo"
                  className="w-12 h-12 sm:w-14 sm:h-14 max-w-full rounded-2xl object-contain bg-white p-1 shadow-lg border-2 border-brand-accent shrink-0 z-10"
                />
                <img
                  src="/images/mascot.png"
                  alt="Krunchh Raja Ambassador"
                  className="w-12 h-12 sm:w-14 sm:h-14 max-w-full rounded-2xl object-cover bg-amber-50 p-0.5 shadow-lg border-2 border-yellow-400 shrink-0 z-20"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white leading-none break-words">
                  ROYAL <span className="text-brand-accent">KRUNCHH</span>
                </span>
                <span className="text-[10px] text-amber-300 font-semibold tracking-wider uppercase mt-1">
                  Quality You Can Trust • Karur
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              Manufacturer and wholesale supplier of premium Samosa Sheets (Samosa Patti), Veg Roll Sheets, and Chicken Roll Sheets. Supplying high-volume commercial kitchens across Tamil Nadu and South India.
            </p>

            <div className="inline-flex items-center gap-2 bg-amber-950/60 border border-amber-800/80 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>100% FSSAI Certified Quality</span>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-amber-200/80 font-bold uppercase tracking-wider">Follow Us:</span>
              <a
                href="https://instagram.com/royalkrunchh"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-500/20 hover:bg-brand-accent text-amber-300 hover:text-brand-dark flex items-center justify-center transition-all"
                title="Instagram @royalkrunchh"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/royalkrunchh"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-500/20 hover:bg-brand-accent text-amber-300 hover:text-brand-dark flex items-center justify-center transition-all"
                title="Facebook @royalkrunchh"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-l-4 border-brand-accent pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> About Our Factory
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> Product Range
                </Link>
              </li>
              <li>
                <Link to="/bulk-orders" className="hover:text-brand-accent transition-colors flex items-center gap-1.5 font-semibold text-emerald-400">
                  <span className="text-brand-accent">›</span> Bulk & Wholesale Enquiries
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> Industry Insights & Guides
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-500">›</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Offerings */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-l-4 border-brand-accent pl-2">
              Wholesale Products
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Standard Restaurant Samosa Sheet</span>
                  <p className="text-xs text-gray-400">3¼ x 8¼ in • Restaurants & Bakeries</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Large Samosa Sheet</span>
                  <p className="text-xs text-gray-400">3¾ x 8½ in • Jumbo Punjabi Style</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Mini Samosa Sheet</span>
                  <p className="text-xs text-gray-400">2½ x 7½ in • Cocktail & Buffet Platters</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Standard Veg/Chicken Roll Sheet</span>
                  <p className="text-xs text-gray-400">6½ x 8 in • Spring & Fast Food Rolls</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-l-4 border-brand-accent pl-2">
              Factory & Sales Office
            </h4>
            <div className="space-y-3.5 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                <span>
                  Manufacturing Plant & Hub<br />
                  Karur, Tamil Nadu - 639001, India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                <a
                  href="tel:+919843417540"
                  className="hover:text-brand-accent transition-colors font-bold text-white"
                >
                  +91 98434 17540
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                <a
                  href="mailto:royalkrunchh@gmail.com"
                  className="hover:text-brand-accent transition-colors text-xs sm:text-sm"
                >
                  royalkrunchh@gmail.com
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={() =>
                    openWhatsApp(
                      'Hello Royal Krunchh, I want to inquire about bulk samosa/roll sheet supply.'
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition-colors"
                >
                  Chat with Sales on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Our Supply Centers & Distribution Network (From Reference Image) */}
        <div className="py-8 border-b border-amber-950/40 text-xs">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-4 h-4 text-brand-accent" />
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-amber-200">
              Our Centers & Wholesale Supply Network
            </h4>
          </div>
          <div className="space-y-2 text-gray-300">
            <div>
              <span className="font-bold text-amber-400">Tamil Nadu: </span>
              <span className="leading-relaxed text-gray-400">
                Ganapathy • Tirupur • Erode • Salem • Hosur • Karapakkam • Urapakkam • Madipakkam • Kanchipuram • Trichy • Tanjore • Sundarapuram • Thiruvallur • Tambaram • Harur • Vadapalani • Thudiyalur • Sathyamangalam • Madurai • Pollachi • Kallakurichi • Vellore • Attur • Namakkal • Chengalpattu • Tirupathur • Sivakasi • Dharmapuri • Nagapattinam • Perambalur • <strong className="text-amber-300">Karur (Factory Hub)</strong> • Krishnagiri • Ariyalur • Mayiladuthurai
              </span>
            </div>
            <div>
              <span className="font-bold text-amber-400">Kerala: </span>
              <span className="leading-relaxed text-gray-400">
                Palakkad • Kozhikode • Kochi • Malappuram • Thrissur
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} ROYAL KRUNCHH. All rights reserved. Karur, Tamil Nadu.</p>
          <div className="flex items-center gap-4">
            <Link to="/admin/login" className="hover:text-brand-accent transition-colors">
              Admin Portal
            </Link>
            <span>•</span>
            <Link to="/faq" className="hover:text-brand-accent transition-colors">
              Help & FAQ
            </Link>
            <span>•</span>
            <Link to="/bulk-orders" className="hover:text-brand-accent transition-colors">
              Wholesale Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
