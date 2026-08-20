import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Mail, Clock, Send, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { apiClient } from '../api/client';
import { useRestaurant } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';

export const ContactPage = () => {
  const { settings } = useRestaurant();
  const { showToast } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    preferredContact: 'WhatsApp',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone) {
      setErrorMsg('Please provide your name and phone number.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg('');

      const payload = {
        customerName: formData.customerName,
        phone: formData.phone,
        preferredContact: formData.preferredContact,
        message: `${formData.email ? `[Email: ${formData.email}] ` : ''}${formData.message}`,
        items: []
      };

      const res = await apiClient.post('/enquiries', payload);
      if (res.success) {
        setSubmitted(true);
        showToast('Your contact enquiry has been submitted!');
        setFormData({
          customerName: '',
          phone: '',
          email: '',
          preferredContact: 'WhatsApp',
          message: ''
        });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0e12] pt-8 pb-24 text-zinc-100">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Contact & Dining Enquiries
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
          Have questions about group dining, menu items, or order placement? Reach out to us.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xl">
              <h2 className="text-xl font-bold text-white font-serif border-b border-white/10 pb-4">
                Restaurant Information
              </h2>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-semibold tracking-wider text-zinc-400">Address</h4>
                    <p className="text-sm font-medium text-white mt-0.5">{settings.address || "Namak Mandi, Peshawar"}</p>
                    <p className="text-xs text-zinc-400">{settings.city || "Peshawar, Khyber Pakhtunkhwa"}</p>
                    <span className="text-[10px] text-amber-400/80 italic block mt-1">
                      {settings.exactLocationNote || "Exact location information to be confirmed."}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-semibold tracking-wider text-zinc-400">Phone</h4>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {settings.phone || "Contact number to be confirmed"}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-semibold tracking-wider text-zinc-400">WhatsApp</h4>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {settings.whatsapp || "Contact number to be confirmed"}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-semibold tracking-wider text-zinc-400">Email</h4>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {settings.email || "contact.demo@nisarcharsi.demo"}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-semibold tracking-wider text-zinc-400">Opening Hours</h4>
                    <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                      {settings.openingHours || "Opening hours to be confirmed with the business"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-10 shadow-xl">
              <h2 className="text-2xl font-bold text-white font-serif mb-2">
                Send Us a Message
              </h2>
              <p className="text-xs text-zinc-400 mb-6">
                Fill in your details below and our team will get in touch via your preferred channel.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-serif">Enquiry Received</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto">
                    Thank you! Your enquiry has been submitted. We will contact you via your selected preferred contact channel.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
                  >
                    Submit Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Your Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Ahmad Khan"
                        className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Phone Number <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 0300 1234567"
                        className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. ahmad@example.com"
                        className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Preferred Contact Method
                      </label>
                      <select
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleChange}
                        className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Phone">Phone Call</option>
                        <option value="Email">Email</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Message / Enquiry Details
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Let us know what you would like to enquire about (table reservation, large BBQ platter, takeaway timing, etc.)..."
                      className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-4 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold py-3.5 px-6 rounded-xl text-sm transition-all transform active:scale-98 shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit Contact Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
