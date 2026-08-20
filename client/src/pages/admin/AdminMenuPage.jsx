import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Flame, 
  Check, 
  X, 
  Star, 
  Eye, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { apiClient } from '../../api/client';
import { SafeImage } from '../../components/common/SafeImage';
import { Modal } from '../../components/common/Modal';
import { useCart } from '../../context/CartContext';

const emptyDish = {
  name: '',
  category: 'Tikka',
  description: '',
  price: 'Price to be confirmed',
  portion: '1 Portion',
  image: '',
  badge: '',
  isFeatured: false,
  isAvailable: true,
  spicyLevel: 'Medium',
  dietary: 'Halal'
};

export const AdminMenuPage = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const { showToast } = useCart();

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentDish, setCurrentDish] = useState(emptyDish);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const fetchMenuAndCats = async () => {
    try {
      setLoading(true);
      const [menuRes, catRes] = await Promise.all([
        apiClient.get('/menu'),
        apiClient.get('/categories')
      ]);

      if (menuRes.success && menuRes.data) {
        setItems(menuRes.data);
      }
      if (catRes.success && catRes.data) {
        setCategories(catRes.data);
      }
    } catch (err) {
      console.warn('Failed to load menu list:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuAndCats();
  }, []);

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrentDish({
      ...emptyDish,
      category: categories[0]?.name || 'Tikka'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (dish) => {
    setIsEditMode(true);
    setCurrentDish({ ...dish });
    setIsModalOpen(true);
  };

  const handleSaveDish = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      if (isEditMode) {
        const res = await apiClient.put(`/menu/${currentDish.id || currentDish._id}`, currentDish);
        if (res.success) {
          showToast(`Updated "${currentDish.name}" successfully!`);
          setIsModalOpen(false);
          fetchMenuAndCats();
        }
      } else {
        const res = await apiClient.post('/menu', currentDish);
        if (res.success) {
          showToast(`Created new dish "${currentDish.name}"!`);
          setIsModalOpen(false);
          fetchMenuAndCats();
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to save dish.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteDish = async (id) => {
    try {
      const res = await apiClient.delete(`/menu/${id}`);
      if (res.success) {
        showToast('Dish deleted successfully.', 'info');
        setDeleteConfirmId(null);
        fetchMenuAndCats();
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete dish.', 'error');
    }
  };

  const toggleAvailability = async (dish) => {
    try {
      const updated = !dish.isAvailable;
      const res = await apiClient.put(`/menu/${dish.id || dish._id}`, { isAvailable: updated });
      if (res.success) {
        showToast(`"${dish.name}" is now marked as ${updated ? 'Available' : 'Unavailable'}.`);
        fetchMenuAndCats();
      }
    } catch (err) {
      showToast('Could not update status', 'error');
    }
  };

  const toggleFeatured = async (dish) => {
    try {
      const updated = !dish.isFeatured;
      const res = await apiClient.put(`/menu/${dish.id || dish._id}`, { isFeatured: updated });
      if (res.success) {
        showToast(`"${dish.name}" ${updated ? 'added to' : 'removed from'} featured.`);
        fetchMenuAndCats();
      }
    } catch (err) {
      showToast('Could not update featured status', 'error');
    }
  };

  const filteredItems = items.filter(item => {
    const matchesCat = selectedCat === 'All' || item.category.toLowerCase() === selectedCat.toLowerCase();
    const matchesSearch = search === '' || item.name.toLowerCase().includes(search.toLowerCase()) || (item.description && item.description.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Menu Management
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Add, edit, change pricing, and configure availability of restaurant dishes.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Dish</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#14151e] p-4 rounded-2xl border border-white/10">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items..."
            className="w-full bg-[#1c1e2a] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
          <button
            onClick={() => setSelectedCat('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer ${
              selectedCat === 'All'
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {categories.map(c => (
            <button
              key={c.id || c._id}
              onClick={() => setSelectedCat(c.name)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer ${
                selectedCat.toLowerCase() === c.name.toLowerCase()
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-[#14151e] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#191b26] text-zinc-400 uppercase tracking-wider font-semibold border-b border-white/10">
              <tr>
                <th className="py-3.5 px-6">Dish / Image</th>
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6">Price</th>
                <th className="py-3.5 px-6 text-center">Featured</th>
                <th className="py-3.5 px-6 text-center">Availability</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredItems.map((dish) => (
                <tr key={dish.id || dish._id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white/10">
                        <SafeImage src={dish.image} alt={dish.name} aspectRatio="aspect-square" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{dish.name}</div>
                        <div className="text-zinc-400 text-[11px] line-clamp-1 max-w-xs">{dish.description}</div>
                        {dish.badge && (
                          <span className="inline-block mt-1 text-[9px] font-bold bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
                            {dish.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-6 text-zinc-300">
                    <span className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 font-medium">
                      {dish.category}
                    </span>
                  </td>

                  <td className="py-4 px-6 font-semibold text-amber-300">
                    {dish.price || "Price to be confirmed"}
                  </td>

                  <td className="py-4 px-6 text-center">
                    <button
                      onClick={() => toggleFeatured(dish)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        dish.isFeatured
                          ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                          : 'bg-white/5 text-zinc-500 hover:text-zinc-300'
                      }`}
                      title={dish.isFeatured ? "Featured on homepage" : "Click to feature"}
                    >
                      <Star className={`w-4 h-4 ${dish.isFeatured ? 'fill-amber-400' : ''}`} />
                    </button>
                  </td>

                  <td className="py-4 px-6 text-center">
                    <button
                      onClick={() => toggleAvailability(dish)}
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                        dish.isAvailable !== false
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/80'
                          : 'bg-red-950/80 text-red-300 border-red-500/40 hover:bg-red-900/80'
                      }`}
                    >
                      {dish.isAvailable !== false ? 'Available' : 'Unavailable'}
                    </button>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(dish)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Dish"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(dish.id || dish._id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete Dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Dish Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditMode ? `Edit Dish: ${currentDish.name}` : 'Add New Menu Dish'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveDish} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Dish Name <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                value={currentDish.name}
                onChange={(e) => setCurrentDish({ ...currentDish, name: e.target.value })}
                required
                placeholder="e.g. Charsi Mutton Karahi"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Category <span className="text-amber-400">*</span>
              </label>
              <select
                value={currentDish.category}
                onChange={(e) => setCurrentDish({ ...currentDish, category: e.target.value })}
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              >
                {categories.map(c => (
                  <option key={c.id || c._id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={currentDish.description}
              onChange={(e) => setCurrentDish({ ...currentDish, description: e.target.value })}
              placeholder="Preparation method, key spices, fresh ingredients..."
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-3 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Price Display Text
              </label>
              <input
                type="text"
                value={currentDish.price}
                onChange={(e) => setCurrentDish({ ...currentDish, price: e.target.value })}
                placeholder="Price to be confirmed / Rs. 1400"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
              <span className="text-[10px] text-zinc-400 mt-0.5 block">
                Allow "Price to be confirmed"
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Portion Size
              </label>
              <input
                type="text"
                value={currentDish.portion}
                onChange={(e) => setCurrentDish({ ...currentDish, portion: e.target.value })}
                placeholder="1 KG / 4 Skewers"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Badge / Tag (Optional)
              </label>
              <input
                type="text"
                value={currentDish.badge}
                onChange={(e) => setCurrentDish({ ...currentDish, badge: e.target.value })}
                placeholder="Signature / Bestseller"
                className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Image URL
            </label>
            <input
              type="url"
              value={currentDish.image}
              onChange={(e) => setCurrentDish({ ...currentDish, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
            {currentDish.image && (
              <div className="mt-2 w-24 h-24 rounded-xl overflow-hidden border border-white/10">
                <SafeImage src={currentDish.image} alt="Preview" aspectRatio="aspect-square" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={currentDish.isFeatured}
                onChange={(e) => setCurrentDish({ ...currentDish, isFeatured: e.target.checked })}
                className="rounded border-white/20 text-amber-500 focus:ring-amber-500"
              />
              <span>Featured Dish (Show on Homepage)</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={currentDish.isAvailable}
                onChange={(e) => setCurrentDish({ ...currentDish, isAvailable: e.target.checked })}
                className="rounded border-white/20 text-amber-500 focus:ring-amber-500"
              />
              <span>Available for Ordering</span>
            </label>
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
              {submitting ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Dish'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-zinc-300">
            Are you sure you want to delete this menu dish? This action will remove it from the digital catalog.
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={() => handleDeleteDish(deleteConfirmId)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
            >
              Delete Dish
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
