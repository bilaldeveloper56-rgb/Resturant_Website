import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, Layers, AlertCircle } from 'lucide-react';
import { apiClient } from '../../api/client';
import { Modal } from '../../components/common/Modal';
import { useCart } from '../../context/CartContext';

const emptyCategory = {
  name: '',
  description: '',
  displayOrder: 1,
  isActive: true
};

export const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useCart();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentCat, setCurrentCat] = useState(emptyCategory);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/categories');
      if (res.success && res.data) {
        setCategories(res.data);
      }
    } catch (err) {
      console.warn('Failed to load categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrentCat({ ...emptyCategory, displayOrder: categories.length + 1 });
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setIsEditMode(true);
    setCurrentCat({ ...cat });
    setIsModalOpen(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      if (isEditMode) {
        const res = await apiClient.put(`/categories/${currentCat.id || currentCat._id}`, currentCat);
        if (res.success) {
          showToast(`Updated category "${currentCat.name}"!`);
          setIsModalOpen(false);
          fetchCategories();
        }
      } else {
        const res = await apiClient.post('/categories', currentCat);
        if (res.success) {
          showToast(`Created category "${currentCat.name}"!`);
          setIsModalOpen(false);
          fetchCategories();
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to save category.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      const res = await apiClient.delete(`/categories/${id}`);
      if (res.success) {
        showToast('Category deleted successfully.', 'info');
        setDeleteConfirmId(null);
        fetchCategories();
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete category.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Food Categories
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Organize digital menu dishes into customer-facing sections.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Categories List Table */}
      <div className="bg-[#14151e] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#191b26] text-zinc-400 uppercase tracking-wider font-semibold border-b border-white/10">
              <tr>
                <th className="py-3.5 px-6">Order</th>
                <th className="py-3.5 px-6">Category Name</th>
                <th className="py-3.5 px-6">Description</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {categories.map((cat, idx) => (
                <tr key={cat.id || cat._id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 font-mono text-amber-400 font-bold">
                    #{cat.displayOrder || idx + 1}
                  </td>
                  <td className="py-4 px-6 font-bold text-white text-sm">
                    {cat.name}
                  </td>
                  <td className="py-4 px-6 text-zinc-400 max-w-md">
                    {cat.description || "No description provided."}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(cat)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(cat.id || cat._id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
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

      {/* Add / Edit Category Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditMode ? `Edit Category: ${currentCat.name}` : 'Add New Category'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSaveCategory} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Category Name <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              value={currentCat.name}
              onChange={(e) => setCurrentCat({ ...currentCat, name: e.target.value })}
              required
              placeholder="e.g. Tikka, Karahi, Desserts"
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Display Order
            </label>
            <input
              type="number"
              value={currentCat.displayOrder}
              onChange={(e) => setCurrentCat({ ...currentCat, displayOrder: Number(e.target.value) })}
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={currentCat.description}
              onChange={(e) => setCurrentCat({ ...currentCat, description: e.target.value })}
              placeholder="Brief summary of dishes included in this section..."
              className="w-full bg-[#1b1c28] border border-white/10 rounded-xl p-3 text-xs text-white focus:border-amber-500 focus:outline-none"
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
              {submitting ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Category'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Category"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-zinc-300">
            Are you sure you want to delete this category? Dishes in this category will remain in the database.
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300"
            >
              Cancel
            </button>
            <button
              onClick={() => handleDeleteCategory(deleteConfirmId)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
            >
              Delete Category
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
