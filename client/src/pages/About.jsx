import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
  Award,
  Factory,
  ArrowRight,
  Phone,
} from 'lucide-react';
import SEO from '../components/SEO';
import { openWhatsApp } from '../utils/whatsapp';

const About = () => {
  const coreValues = [
    {
      title: 'Quality You Can Trust',
      desc: 'Precision thickness control, minimal oil absorption, and consistent crispy blistering in every batch.',
      icon: Award,
    },
    {
      title: 'Hygiene First',
      desc: 'Manufactured under 100% FSSAI-compliant clean-room conditions with strict touch-free packaging.',
      icon: ShieldCheck,
    },
    {
      title: 'Reliability',
      desc: 'Guaranteed dispatch timelines so your restaurants and catering events never face kitchen stockouts.',
      icon: Factory,
    },
    {
      title: 'Craftsmanship',
      desc: 'Blending traditional manual delicacy with high-speed automated machine consistency.',
      icon: Sparkles,
    },
    {
      title: 'Partnership',
      desc: 'We see ourselves not just as a vendor, but as a strategic culinary supplier growing with your business.',
      icon: HeartHandshake,
    },
  ];

  return (
    <>
      <SEO
        title="About Us | Premium Samosa & Roll Sheet Manufacturer"
        description="Learn about Royal Krunchh's vision, mission, and core values. Producing FSSAI-certified samosa sheets and roll sheets in Karur, Tamil Nadu since 2020."
      />

      {/* Header Banner */}
      <section className="bg-brand-dark text-white py-16 lg:py-20 border-b-4 border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-4">
            <img
              src="/royal-krunchh-logo.jpg"
              alt="Royal Krunchh Logo"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-contain bg-white p-2 shadow-2xl border-2 border-amber-300"
            />
            <div className="relative">
              <img
                src="/images/mascot.png"
                alt="Krunchh Raja Mascot"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover bg-amber-50 p-1 shadow-2xl border-2 border-amber-400"
              />
              <span className="absolute -bottom-2 -right-2 bg-brand-primary text-white text-[9px] font-black px-2 py-0.5 rounded-full border border-white">
                Brand AI
              </span>
            </div>
          </div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-700 text-brand-accent font-bold text-xs uppercase tracking-wider">
            About Royal Krunchh • Represented by Krunchh Raja 👑
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Crafting the Foundation of Crispy Perfection
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Karur’s dedicated B2B food manufacturing specialist delivering fresh, dependable samosa and roll sheets to kitchens across Tamil Nadu and South India.
          </p>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="bg-white py-10 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="p-4 rounded-2xl bg-brand-cream border border-brand-creamDark">
              <span className="block text-3xl sm:text-4xl font-black text-brand-primary">5+ Years</span>
              <span className="text-xs sm:text-sm font-bold text-brand-muted uppercase tracking-wider mt-1 block">
                Experience (Since 2020)
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream border border-brand-creamDark">
              <span className="block text-3xl sm:text-4xl font-black text-brand-primary">100+</span>
              <span className="text-xs sm:text-sm font-bold text-brand-muted uppercase tracking-wider mt-1 block">
                Satisfied B2B Customers
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream border border-brand-creamDark">
              <span className="block text-3xl sm:text-4xl font-black text-brand-primary">100%</span>
              <span className="text-xs sm:text-sm font-bold text-brand-muted uppercase tracking-wider mt-1 block">
                FSSAI Certified Quality
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-brand-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-soft space-y-4 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-brand-primary flex items-center justify-center">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-brand-charcoal">Our Vision</h2>
              <blockquote className="text-base text-brand-muted leading-relaxed italic border-l-4 border-brand-primary pl-4">
                "To become Tamil Nadu's most trusted name in fresh samosa and roll sheets — known by wholesalers, retailers, and exporters alike for consistency, hygiene, and quality that never varies from batch to batch."
              </blockquote>
            </div>

            {/* Mission Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-soft space-y-4 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-brand-amberDark flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-extrabold text-brand-charcoal">Our Mission</h2>
              <blockquote className="text-base text-brand-muted leading-relaxed italic border-l-4 border-brand-accent pl-4">
                "At Royal Krunchh, our mission is to supply fresh, high-quality samosa sheets and roll sheets to B2B partners across India — made with care, backed by FSSAI certification, and delivered with the reliability that businesses can build their own products on."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Guiding Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
              Our Core Values
            </h2>
            <p className="text-brand-muted text-base">
              The fundamental standards that drive our production lines every morning in Karur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-brand-cream/60 border border-gray-200 rounded-2xl p-7 hover:shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-white text-brand-primary shadow-sm flex items-center justify-center mb-5 border border-gray-100">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-charcoal mb-2">{val.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manufacturing & Plant Hub Section */}
      <section className="py-20 bg-brand-cream/60 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-emerald-100/60 px-3 py-1 rounded-full">
                Karur Production Facility
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
                Rooted in Karur, Supplying South India
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                Operating out of Karur, Tamil Nadu, Royal Krunchh leverages central transportation access to deliver ultra-fresh pastry sheets to dining establishments, quick-service snack kiosks, and commercial frozen food distributors.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Unbleached, high-tensile food grade refined flour</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Automated temperature-controlled mixing and rolling</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Insulated, multi-layer hygienic packaging for fresh delivery</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-8 border border-amber-200 shadow-elevated space-y-6 relative overflow-hidden">
                <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                  <img
                    src="/images/mascot.png"
                    alt="Krunchh Raja Ambassador"
                    className="w-16 h-16 rounded-2xl object-cover bg-amber-50 p-1 border-2 border-amber-300 shadow-sm"
                  />
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-brand-primary">AI Brand Ambassador</span>
                    <h3 className="text-xl font-extrabold text-brand-charcoal">Partner With Us Today</h3>
                    <p className="text-xs text-brand-muted">Approved by Krunchh Raja for 100% Quality</p>
                  </div>
                </div>
                <p className="text-sm text-brand-muted">
                  Discover how consistent patti sheets can eliminate line tears, lower oil usage, and keep your customers returning.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/bulk-orders"
                    className="flex-1 text-center py-3.5 px-6 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-sm font-bold shadow transition-colors"
                  >
                    Request Wholesale Quote
                  </Link>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        'Hello Royal Krunchh, I would like to know more about your factory operations and wholesale supply terms.'
                      )
                    }
                    className="flex-1 text-center py-3.5 px-6 rounded-xl border border-emerald-600 bg-emerald-50 text-emerald-800 text-sm font-bold hover:bg-emerald-100 transition-colors"
                  >
                    Order on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
