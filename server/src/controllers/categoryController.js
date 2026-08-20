const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const MenuCategory = require('../models/MenuCategory');

const getCategories = async (req, res, next) => {
  try {
    if (dbState.isDemoMode) {
      const categories = store.getCategories();
      return res.json({ success: true, count: categories.length, data: categories });
    }

    const categories = await MenuCategory.find({ isActive: true }).sort({ displayOrder: 1 });
    res.json({ success: true, count: categories.length, data: categories });
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, description, displayOrder } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }

    const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

    if (dbState.isDemoMode) {
      const newCat = store.createCategory({ name, slug, description, displayOrder });
      return res.status(201).json({
        success: true,
        message: 'Category created successfully',
        data: newCat
      });
    }

    const newCat = await MenuCategory.create({ name, slug, description, displayOrder });
    res.status(201).json({ success: true, message: 'Category created successfully', data: newCat });
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (updateData.name && !updateData.slug) {
      updateData.slug = updateData.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    }

    if (dbState.isDemoMode) {
      const updated = store.updateCategory(id, updateData);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      return res.json({ success: true, message: 'Category updated successfully', data: updated });
    }

    const updated = await MenuCategory.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({ success: true, message: 'Category updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const deleted = store.deleteCategory(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      return res.json({ success: true, message: 'Category deleted successfully' });
    }

    const deleted = await MenuCategory.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
