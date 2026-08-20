import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Image as ImageIcon, Tag, Eye } from 'lucide-react';
import { apiClient } from '../../api/client';
import { SafeImage } from '../../components/common/SafeImage';
import { Modal } from '../../components/common/Modal';
import { useCart } from '../../context/CartContext';

const emptyGalleryItem = {
  title: '',
  category: 'Food',
  imageUrl: '',
  caption: ''
};

export const AdminGalleryPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState(emptyGalleryItem);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const { showToast } = useCart();

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/gallery');
      if (res.success && res.data) {
        setItems(res.data);
      }
    } catch (err) {
      console.warn('Failed to load gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleCreateItem = async (e) => {
    e.preventDefault();
    if (!newItem.imageUrl) {
      showToast('Image URL is required', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await apiClient.post('/gallery', newItem);
      if (res.success) {
        showToast('New photo added to gallery!');
        setIsModalOpen(false);
        setNewItem(emptyGalleryItem);
        fetchGallery();
      }
    } catch (err) {
      showToast(err.message || 'Failed to add image', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const res = await apiClient.delete(`/gallery/${id}`);
      if (res.success) {
        showToast('Photo removed from gallery.', 'info');
        setDeleteConfirmId(null);
        fetchGallery();
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete photo', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Gallery Management
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Manage public restaurant visuals, grill photos, and dining atmosphere showcase.
          </p>
        </div>

        <button
          onClick={() => { setNewItem(emptyGalleryItem); setIsModalOpen(true); }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Photo</span>
        </button>
      </div>

      {/* Grid */}
      <div className="bg-[#14151e] rounded-3xl border border-white/10 p-6 shadow-xl">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="rounded-2xl bg-[#1c1e2a] h-48 skeleton-shimmer" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-xs text-zinc-400">
            No gallery items found. Click "Add Photo" to upload your first visual.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <div
                key={item.id || item._id}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#191b26] flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title || "Gallery photo"}
                    aspectRatio="aspect-[4/3]"
                    fallbackTitle={item.title}
                  />
                  <span className="absolute top-2 left-2 text-[10px] font-bold bg-black/70 text-amber-300 px-2 py-0.5 rounded-full border border-white/10 backdrop-blur-md">
                    {item.category || "Food"}
                  </span>
                  <button
                    onClick={() => setDeleteConfirmId(item.id || item._id)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-red-600 text-white transition-colors cursor-pointer"
                    title="Delete Photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3.5">
                  <h4 className="text-xs font-bold text-white line-clamp-1">{item.title || "Untitled Image"}</h4>
                  <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{item.caption || "Demo photo"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Photo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Gallery Photo"
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleCreateItem} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Photo Title
            </label>
            <input
              type="text"
              value={newItem.title}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              placeholder="e.g. Live Charcoal Grilling Station"
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Category
            </label>
            <select
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="Food">Food</option>
              <option value="Ambiance">Ambiance</option>
              <option value="Kitchen & Grill">Kitchen & Grill</option>
              <option value="Drinks">Drinks</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Image URL <span className="text-amber-400">*</span>
            </label>
            <input
              type="url"
              value={newItem.imageUrl}
              onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
              required
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
            {newItem.imageUrl && (
              <div className="mt-2 w-32 h-24 rounded-xl overflow-hidden border border-white/10">
                <SafeImage src={newItem.imageUrl} alt="Preview" aspectRatio="aspect-[4/3]" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Caption / Description
            </label>
            <input
              type="text"
              value={newItem.caption}
              onChange={(e) => setNewItem({ ...newItem, caption: e.target.value })}
              placeholder="Brief description of the shot..."
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-md"
            >
              {submitting ? 'Adding...' : 'Add Photo'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Photo"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-zinc-300">
            Are you sure you want to delete this photo from the restaurant gallery?
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={() => handleDeleteItem(deleteConfirmId)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
            >
              Delete Photo
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
