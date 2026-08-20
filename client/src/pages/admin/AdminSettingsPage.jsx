import React, { useState, useEffect } from 'react';
import { Settings, Save, RefreshCw, AlertCircle, ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import { apiClient } from '../../api/client';
import { useRestaurant } from '../../context/RestaurantContext';
import { useCart } from '../../context/CartContext';
import { Modal } from '../../components/common/Modal';

export const AdminSettingsPage = () => {
  const { settings, refreshSettings, updateSettingsState } = useRestaurant();
  const { showToast } = useCart();

  const [formData, setFormData] = useState({ ...settings });
  const [submitting, setSubmitting] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useEffect(() => {
    setFormData({ ...settings });
  }, [settings]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const res = await apiClient.put('/settings', formData);
      if (res.success && res.data) {
        updateSettingsState(res.data);
        showToast('Restaurant platform settings updated successfully!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to update settings', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetDemoData = async () => {
    try {
      setSubmitting(true);
      const res = await apiClient.post('/settings/reset-demo');
      if (res.success) {
        await refreshSettings();
        setResetModalOpen(false);
        showToast('Platform restored to clean default demo data!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to reset demo data', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Restaurant Platform Configuration
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Customize branding, contact channels, location info, and copy to reuse this website for any restaurant client.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 text-xs font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Defaults</span>
        </button>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Brand & Identity */}
        <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white font-serif border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Brand & Identity</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Restaurant Name <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                name="restaurantName"
                value={formData.restaurantName || ''}
                onChange={handleChange}
                required
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Subtitle
              </label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle || ''}
                onChange={handleChange}
                placeholder="Restaurant & BBQ"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Tagline / Catchphrase
            </label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline || ''}
              onChange={handleChange}
              placeholder="Traditional Pakistani BBQ & Dining"
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Hero Section Copy & Visuals */}
        <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white font-serif border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Homepage Hero Copy & Visuals</span>
          </h2>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Hero Headline
            </label>
            <input
              type="text"
              name="heroHeadline"
              value={formData.heroHeadline || ''}
              onChange={handleChange}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Hero Description
            </label>
            <textarea
              rows={2}
              name="heroDescription"
              value={formData.heroDescription || ''}
              onChange={handleChange}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-3 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Hero Background Image URL
            </label>
            <input
              type="url"
              name="heroImage"
              value={formData.heroImage || ''}
              onChange={handleChange}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Contact & Location Configuration */}
        <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white font-serif border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Contact Channels & Location</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone || ''}
                onChange={handleChange}
                placeholder="Contact number to be confirmed"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                WhatsApp Number
              </label>
              <input
                type="text"
                name="whatsapp"
                value={formData.whatsapp || ''}
                onChange={handleChange}
                placeholder="Contact number to be confirmed"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleChange}
                placeholder="contact.demo@nisarcharsi.demo"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Physical Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                placeholder="Namak Mandi, Peshawar"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                City / Region
              </label>
              <input
                type="text"
                name="city"
                value={formData.city || ''}
                onChange={handleChange}
                placeholder="Peshawar, KP"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Location Verification Note
              </label>
              <input
                type="text"
                name="exactLocationNote"
                value={formData.exactLocationNote || ''}
                onChange={handleChange}
                placeholder="Exact location information to be confirmed."
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Opening Hours Text
              </label>
              <input
                type="text"
                name="openingHours"
                value={formData.openingHours || ''}
                onChange={handleChange}
                placeholder="Opening hours to be confirmed with the business"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Demo Compliance & Disclaimers */}
        <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-base font-bold text-white font-serif border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span>Compliance & Concept Disclaimer</span>
          </h2>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Public Disclaimer Banner Text
            </label>
            <textarea
              rows={3}
              name="disclaimer"
              value={formData.disclaimer || ''}
              onChange={handleChange}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-3 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold text-sm shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{submitting ? 'Saving Configuration...' : 'Save All Settings'}</span>
          </button>
        </div>
      </form>

      {/* Reset Defaults Modal */}
      <Modal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Restore Default Demo Data"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-zinc-300 leading-relaxed">
            This will reset all restaurant settings, menu dishes, categories, and demo enquiries back to their default Nisar Charsi Tikka initial state.
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setResetModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={handleResetDemoData}
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-md"
            >
              {submitting ? 'Resetting...' : 'Yes, Restore Defaults'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
