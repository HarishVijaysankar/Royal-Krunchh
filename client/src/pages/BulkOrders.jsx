import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  Sparkles,
  Building,
  Send,
} from 'lucide-react';
import SEO from '../components/SEO';
import { bulkOrderService } from '../services/bulkOrderService';
import { openWhatsApp, buildBulkOrderMessage } from '../utils/whatsapp';

const BulkOrders = () => {
  const [searchParams] = useSearchParams();

  const businessTags = [
    'Restaurants',
    'Hotels',
    'Catering Services',
    'Tea Shops',
    'Bakeries',
    'Food Manufacturers',
    'Supermarkets',
    'Distributors',
  ];

  const productOptions = [
    'Samosa Sheets',
    'Veg Roll Sheets',
    'Chicken Roll Sheets',
    'Custom Size',
  ];

  const frequencyOptions = [
    'One-time',
    'Weekly',
    'Monthly',
    'Regular Bulk Supply',
  ];

  const makingMethodOptions = [
    'Manual (Hand-made)',
    'Machine-made',
  ];

  const [formData, setFormData] = useState({
    businessName: '',
    phone: '',
    address: '',
    product: 'Samosa Sheets',
    quantity: '100',
    frequency: 'Regular Bulk Supply',
    makingMethod: 'Machine-made',
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    const prefillProduct = searchParams.get('product');
    if (prefillProduct && productOptions.includes(prefillProduct)) {
      setFormData((prev) => ({ ...prev, product: prefillProduct }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business Name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 10) {
        newErrors.phone = 'Please provide a valid 10-digit phone number';
      }
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Complete Address is required';
    }
    if (!formData.product) {
      newErrors.product = 'Please select a product';
    }
    if (!formData.quantity || Number(formData.quantity) <= 0) {
      newErrors.quantity = 'Please enter a valid quantity of packs';
    }
    if (!formData.frequency) {
      newErrors.frequency = 'Please select required frequency';
    }
    if (!formData.makingMethod) {
      newErrors.makingMethod = 'Please select preferred making method';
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

      // 1. Send to Express Backend -> MongoDB
      const res = await bulkOrderService.createBulkOrder({
        businessName: formData.businessName.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        product: formData.product,
        quantity: Number(formData.quantity),
        frequency: formData.frequency,
        makingMethod: formData.makingMethod,
      });

      // 2. Prepare WhatsApp pre-filled message
      const whatsappMessage = buildBulkOrderMessage(formData);

      // 3. Open WhatsApp in new tab
      openWhatsApp(whatsappMessage);

      // 4. Update UI with success response
      setSuccessData({ ...res.data, savedToDatabase: true });
    } catch (err) {
      // WhatsApp is the sales-desk path and must still work if the API/DB is down.
      console.error('Bulk enquiry API unavailable; opening WhatsApp instead:', err);
      openWhatsApp(buildBulkOrderMessage(formData));
      setSuccessData({ ...formData, savedToDatabase: false });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppDirect = () => {
    openWhatsApp(
      'Hello Royal Krunchh, I am looking for bulk samosa and roll sheets supply. Please share your wholesale price catalog.'
    );
  };

  return (
    <>
      <SEO
        title="Wholesale Bulk Samosa & Roll Sheets Supply Enquiry"
        description="Looking for bulk samosa sheet supply? Submit our wholesale enquiry form to receive direct factory pricing and instant WhatsApp dispatch confirmation."
      />

      <section className="py-12 lg:py-20 bg-gradient-to-b from-brand-cream/80 via-white to-brand-cream/50 min-h-[calc(100vh-80px)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: Wholesale Supply Information (Matching Design Reference) */}
            <div className="lg:col-span-6 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-brand-primary text-xs font-bold uppercase tracking-wider border border-emerald-300">
                <ShieldCheck className="w-4 h-4 text-brand-primary" />
                <span>Wholesale Supply</span>
              </div>

              {/* Exact Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
                Looking for Bulk Samosa Sheet Supply?
              </h1>

              {/* Exact Description */}
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                Reliable bulk samosa sheet supply for food businesses and distributors across South India and India.
              </p>

              {/* Business Type Tags */}
              <div className="pt-2 space-y-3">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Supplying Trusted Partners Across:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {businessTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-2 rounded-xl bg-white border border-gray-200/90 text-brand-charcoal text-xs sm:text-sm font-semibold shadow-xs hover:border-brand-primary hover:text-brand-primary transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Wholesale Assurances */}
              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-creamDark space-y-3">
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Fresh daily batches manufactured in Karur, Tamil Nadu</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Manual and machine-made options available in all sizes</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                  <span>Direct phone & WhatsApp coordination: <strong>+91 98434 17540</strong></span>
                </div>
              </div>

              {/* Action Buttons on Left */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-emerald text-white text-sm font-bold shadow-md transition-all"
                >
                  Request Wholesale Price
                </a>

                <button
                  onClick={handleWhatsAppDirect}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Bulk Enquiry Details Form (Matching Screenshot Structure) */}
            <div id="enquiry-form" className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/90 shadow-elevated relative">
                
                {/* Form Header */}
                <div className="mb-6 pb-4 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-extrabold text-brand-charcoal">
                      Bulk Enquiry Details
                    </h2>
                    <p className="text-xs text-brand-muted mt-1">
                      Direct factory quotation & WhatsApp coordination
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-brand-cream flex items-center justify-center text-brand-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>

                {/* Success Notification Banner */}
                {successData && (
                  <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-2 animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      <h4 className="font-bold text-base">{successData.savedToDatabase ? 'Enquiry Saved & WhatsApp Opened!' : 'WhatsApp Opened!'}</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-800">
                      {successData.savedToDatabase
                        ? <>Your enquiry for <strong>{successData.businessName}</strong> has been registered in our database. Please also send the pre-filled WhatsApp message to reach our sales desk.</>
                        : <>Please send the pre-filled WhatsApp message for <strong>{successData.businessName}</strong> to reach our sales desk. It was not saved to the website database.</>}
                    </p>
                    <button
                      onClick={() => {
                        setSuccessData(null);
                        setFormData({
                          businessName: '',
                          phone: '',
                          address: '',
                          product: 'Samosa Sheets',
                          quantity: '100',
                          frequency: 'Regular Bulk Supply',
                          makingMethod: 'Machine-made',
                        });
                      }}
                      className="text-xs font-bold text-emerald-700 underline pt-1 block"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                )}

                {/* Server Error Message */}
                {serverError && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <p className="font-bold">Error submitting form</p>
                      <p>{serverError}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Field 1: Business Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Business Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Sree Murugan Sweets & Bakery"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                        errors.businessName
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-xs text-red-600 mt-1">{errors.businessName}</p>
                    )}
                  </div>

                  {/* Field 2: Phone Number */}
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

                  {/* Field 3: Complete Address */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Complete Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      rows="2"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="e.g. 45, Bazaar Street, Karur, Tamil Nadu"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                        errors.address
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                      }`}
                    ></textarea>
                    {errors.address && (
                      <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* Field 4: Select Product */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Select Product <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-white"
                      >
                        {productOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Field 5: Quantity (packs) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Quantity (packs) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        min="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g. 100"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                          errors.quantity
                            ? 'border-red-500 bg-red-50/30'
                            : 'border-gray-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                        }`}
                      />
                      {errors.quantity && (
                        <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>
                      )}
                    </div>
                  </div>

                  {/* Field 6: Required Frequency */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Required Frequency <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-white"
                      >
                        {frequencyOptions.map((freq) => (
                          <option key={freq} value={freq}>
                            {freq}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Field 7: Preferred Making Method */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                        Preferred Making Method <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="makingMethod"
                        value={formData.makingMethod}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-white"
                      >
                        {makingMethodOptions.map((method) => (
                          <option key={method} value={method}>
                            {method}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Submitting enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Enquiry & Open WhatsApp</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-gray-500 mt-2">
                      Launches WhatsApp to connect with our Karur sales desk and saves to our database when the live system is connected.
                    </p>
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

export default BulkOrders;
