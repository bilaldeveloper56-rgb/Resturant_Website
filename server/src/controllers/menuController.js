const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const MenuItem = require('../models/MenuItem');

const getMenu = async (req, res, next) => {
  try {
    const { category, isFeatured, search } = req.query;

    if (dbState.isDemoMode) {
      const items = store.getMenuItems({ category, isFeatured, search });
      return res.json({ success: true, count: items.length, data: items });
    }

    const query = {};
    if (category && category !== 'All') {
      query.category = new RegExp(`^${category}$`, 'i');
    }
    if (isFeatured !== undefined) {
      query.isFeatured = isFeatured === 'true';
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const items = await MenuItem.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

const getMenuItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const item = store.getMenuItemById(id);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Food item not found' });
      }
      return res.json({ success: true, data: item });
    }

    const item = await MenuItem.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

const createMenuItem = async (req, res, next) => {
  try {
    const {
      name,
      category,
      categoryId,
      description,
      price,
      numericPrice,
      priceLabel,
      portion,
      image,
      isFeatured,
      isAvailable,
      badge,
      spicyLevel,
      dietary
    } = req.body;

    if (!name || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name and Category are required'
      });
    }

    const formattedPrice = price ? String(price).trim() : 'Price to be confirmed';

    const itemPayload = {
      name,
      category,
      categoryId: categoryId || '',
      description: description || '',
      price: formattedPrice,
      numericPrice: numericPrice !== undefined ? numericPrice : null,
      priceLabel: priceLabel || 'Demo Price / To be confirmed',
      portion: portion || '',
      image: image || '',
      isFeatured: Boolean(isFeatured),
      isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true,
      badge: badge || '',
      spicyLevel: spicyLevel || 'Medium',
      dietary: dietary || 'Halal'
    };

    if (dbState.isDemoMode) {
      const newItem = store.createMenuItem(itemPayload);
      return res.status(201).json({
        success: true,
        message: 'Menu item created successfully',
        data: newItem
      });
    }

    const newItem = await MenuItem.create(itemPayload);
    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      data: newItem
    });
  } catch (error) {
    next(error);
  }
};

const updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (dbState.isDemoMode) {
      const updated = store.updateMenuItem(id, updateData);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Menu item not found' });
      }
      return res.json({
        success: true,
        message: 'Menu item updated successfully',
        data: updated
      });
    }

    const updated = await MenuItem.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.json({
      success: true,
      message: 'Menu item updated successfully',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

const deleteMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const deleted = store.deleteMenuItem(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Menu item not found' });
      }
      return res.json({ success: true, message: 'Menu item deleted successfully' });
    }

    const deleted = await MenuItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenu,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};
