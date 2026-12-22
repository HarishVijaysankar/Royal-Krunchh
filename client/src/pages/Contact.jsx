import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Instagram,
  Facebook,
} from 'lucide-react';
import SEO from '../components/SEO';
import { contactService } from '../services/contactService';
import { openWhatsApp, buildContactMessage } from '../utils/whatsapp';

const Contact = () => {
  const enquiryTypes = [
    'Product Enquiry',
    'Wholesale Enquiry',
    'Custom Size',
    'Sample Request',
    'General Enquiry',
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: 'Wholesale Enquiry',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your contact phone number';
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide your message or question';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setServerError(null);

      // Save to MongoDB
      await contactService.submitContact(formData);

      // Optionally launch WhatsApp
      const waMsg = buildContactMessage(formData);
      openWhatsApp(waMsg);

      setSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        enquiryType: 'Wholesale Enquiry',
        message: '',
      });
    } catch (err) {
      // WhatsApp must still work if the API/DB is unavailable.
      console.error('Contact API unavailable; opening WhatsApp instead:', err);
      openWhatsApp(buildContactMessage(formData));
      setSuccess(true);
      setServerError('WhatsApp has been opened with your message. Please press send there; it was not saved to the website database.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Royal Krunchh | Karur Samosa Sheet Manufacturer"
        description="Get in touch with Royal Krunchh for wholesale samosa and roll sheet inquiries, samples, and plant supply schedules. Phone: 9843417540, Email: royalkrunchh@gmail.com."
      />

      <section className="bg-brand-dark text-white py-16 border-b-4 border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-700 text-brand-accent font-bold text-xs uppercase tracking-wider">
            Karur Sales Desk & Manufacturing Hub
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact Royal Krunchh
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Reach our wholesale team for commercial rate inquiries, sample requests, and distribution partnership discussions.
          </p>
        </div>
      </section>

      <section className="py-16 bg-brand-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-emerald-100 px-3 py-1 rounded-full">
                  Direct Coordination
                </span>
                <h2 className="text-2xl font-extrabold text-brand-charcoal">
                  Speak Directly With Our Manufacturing Desk
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  We reply rapidly during commercial kitchen preparation hours.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Phone */}
                <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-brand-primary flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Wholesale Helpline
                    </h3>
                    <a
                      href="tel:+919843417540"
                      className="text-lg font-extrabold text-brand-charcoal hover:text-brand-primary block mt-0.5"
                    >
                      +91 98434 17540
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Direct calls & WhatsApp support</p>
                  </div>
                </div>

                {/* Email */}
                <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-brand-amberDark flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Email Inquiries
                    </h3>
                    <a
                      href="mailto:royalkrunchh@gmail.com"
                      className="text-base sm:text-lg font-extrabold text-brand-charcoal hover:text-brand-primary block mt-0.5"
                    >
                      royalkrunchh@gmail.com
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Responses within 2 to 4 business hours</p>
                  </div>
                </div>

                {/* Factory Location */}
                <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-brand-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Factory & Operations
                    </h3>
                    <p className="text-sm font-bold text-brand-charcoal mt-0.5">
                      Karur, Tamil Nadu - 639001, India
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      FSSAI Registered Food Manufacturing Facility
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Operating Schedule
                    </h3>
                    <p className="text-sm font-bold text-brand-charcoal mt-0.5">
                      Monday - Saturday: 8:00 AM – 8:00 PM
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Sunday: Urgent kitchen dispatches only</p>
                  </div>
                </div>

                {/* Social Connect Card */}
                <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Connect on Social Media
                    </h3>
                    <p className="text-sm font-bold text-brand-charcoal mt-0.5">
                      @royalkrunchh
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Daily kitchen updates & recipes</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://instagram.com/royalkrunchh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors"
                      title="Follow on Instagram"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://facebook.com/royalkrunchh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors"
                      title="Follow on Facebook"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-elevated">
                <div className="mb-6 pb-4 border-b border-gray-100">
                  <h2 className="text-2xl font-extrabold text-brand-charcoal">
                    Send Us an Enquiry
                  </h2>
                  <p className="text-xs text-brand-muted mt-1">
                    Fill out the form below. We will save your query and connect on WhatsApp.
                  </p>
                </div>

                {success && (
                  <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-1 animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                    </div>
                    <p className="text-xs text-emerald-800">
                      Thank you for contacting Royal Krunchh. Our representative will get in touch with you shortly.
                    </p>
                  </div>
                )}

                {serverError && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm">{serverError}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                          errors.name
                            ? 'border-red-500 bg-red-50/30'
                            : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9843417540"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                          errors.phone
                            ? 'border-red-500 bg-red-50/30'
                            : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. business@gmail.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Enquiry Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-white"
                      >
                        {enquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Your Message / Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please mention your location, required sheet size, approximate weekly volume, or sample request..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                        errors.message
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-primary hover:bg-brand-emerald text-white font-bold text-sm sm:text-base shadow-lg transition-all disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Submit Message & Open WhatsApp</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
