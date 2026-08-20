import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Plus, Minus, Trash2, Send, CheckCircle2, AlertCircle, ArrowLeft, Utensils, ShieldCheck, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import { apiClient } from '../api/client';
import { SafeImage } from '../components/common/SafeImage';

export const OrderPage = () => {
  const { items, updateQuantity, removeItem, clearCart, totalCount, showToast } = useCart();
  const { settings } = useRestaurant();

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
      setErrorMsg('Please enter your name and contact phone number.');
      return;
    }

    if (items.length === 0) {
      setErrorMsg('Please add at least one food item to your order enquiry.');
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
        items: items.map(it => ({
          itemId: it.id || it._id,
          name: it.name,
          quantity: it.quantity,
          price: it.price || 'Price to be confirmed'
        }))
      };

      const res = await apiClient.post('/enquiries', payload);
      if (res.success) {
        setSubmitted(true);
        clearCart();
        showToast('Your order enquiry has been submitted successfully!');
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Demo Order / Enquiry System</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Order / Dining Enquiry
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
          Select your dishes and submit your enquiry. Our team will coordinate your order via your preferred contact channel.
        </p>

        {/* Demo Disclaimer notice */}
        <div className="mt-4 inline-flex items-center gap-2 bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs px-4 py-1.5 rounded-full max-w-2xl mx-auto text-left">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Demo Order / Enquiry — No payment required. Official pricing and orders should be confirmed directly with the restaurant.</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {submitted ? (
          /* Submission Success View */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-[#14151e] border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif mb-2">
                Your Enquiry Has Been Submitted!
              </h2>
              <p className="text-zinc-300 text-sm leading-relaxed max-w-md mx-auto">
                Thank you for your enquiry. In a live environment, the restaurant management at {settings.restaurantName} ({settings.address}) would contact you via <strong>{formData.preferredContact}</strong> to confirm portion sizes, timings, and availability.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-zinc-400 text-left space-y-1">
              <div className="font-semibold text-zinc-200">Enquiry Protocol:</div>
              <div>• Status: <span className="text-amber-400 font-medium">New / Received</span></div>
              <div>• Platform: <span className="text-amber-400 font-medium">Concept Demo</span></div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link
                to="/menu"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/20"
              >
                Browse Menu Again
              </Link>
              <button
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/10"
              >
                Create Another Enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          /* Normal Enquiry Screen */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-amber-400" />
                    <h2 className="text-lg font-bold text-white font-serif">
                      Selected Dishes ({totalCount})
                    </h2>
                  </div>

                  {items.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-xs text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <div className="py-12 text-center space-y-4">
                    <ShoppingBag className="w-12 h-12 text-zinc-600 mx-auto" />
                    <p className="text-sm text-zinc-400">Your enquiry cart is currently empty.</p>
                    <Link
                      to="/menu"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs shadow-md"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Browse & Add Dishes</span>
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-white/5">
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.div
                          key={item.id || item._id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="py-4 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/10">
                              <SafeImage src={item.image} alt={item.name} aspectRatio="aspect-square" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-white line-clamp-1">{item.name}</h3>
                              <span className="text-[11px] text-amber-300 block">
                                {item.price || "Price to be confirmed"}
                              </span>
                              {item.portion && (
                                <span className="text-[10px] text-zinc-400 block">{item.portion}</span>
                              )}
                            </div>
                          </div>

                          {/* Quantity and Delete Controls */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center bg-[#1c1e2a] border border-white/10 rounded-xl p-0.5">
                              <button
                                onClick={() => updateQuantity(item.id || item._id, (item.quantity || 1) - 1)}
                                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold text-white">
                                {item.quantity || 1}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id || item._id, (item.quantity || 1) + 1)}
                                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.id || item._id)}
                              className="text-zinc-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Customer Details Form */}
            <div className="lg:col-span-5">
              <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl space-y-6">
                <h2 className="text-xl font-bold text-white font-serif pb-2 border-b border-white/10">
                  Customer & Enquiry Details
                </h2>

                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Your Full Name <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Tariq Khan"
                      className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Phone / Mobile Number <span className="text-amber-400">*</span>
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

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Preferred Follow-up Channel
                    </label>
                    <select
                      name="preferredContact"
                      value={formData.preferredContact}
                      onChange={handleChange}
                      className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      <option value="WhatsApp">WhatsApp Message</option>
                      <option value="Phone">Direct Phone Call</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Special Instructions / Timing Notes
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="e.g. Table for 4 people at 8:00 PM, spice level preference, or takeaway collection time..."
                      className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || items.length === 0}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold py-3.5 px-6 rounded-xl text-sm transition-all transform active:scale-98 shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting Enquiry...' : 'Submit Order Enquiry'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
