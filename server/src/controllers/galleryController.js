const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const GalleryItem = require('../models/GalleryItem');

const getGallery = async (req, res, next) => {
  try {
    const { category } = req.query;

    if (dbState.isDemoMode) {
      const list = store.getGallery(category);
      return res.json({ success: true, count: list.length, data: list });
    }

    const query = {};
    if (category && category !== 'All') {
      query.category = new RegExp(`^${category}$`, 'i');
    }

    const list = await GalleryItem.find(query).sort({ displayOrder: 1, createdAt: -1 });
    res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    next(error);
  }
};

const createGalleryItem = async (req, res, next) => {
  try {
    const { title, category, imageUrl, caption, displayOrder } = req.body;

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Image URL is required'
      });
    }

    const payload = {
      title: title || 'Restaurant Gallery',
      category: category || 'Food',
      imageUrl,
      caption: caption || 'Demo image representation',
      displayOrder: displayOrder || 0
    };

    if (dbState.isDemoMode) {
      const newItem = store.createGalleryItem(payload);
      return res.status(201).json({
        success: true,
        message: 'Gallery item added successfully',
        data: newItem
      });
    }

    const newItem = await GalleryItem.create(payload);
    res.status(201).json({
      success: true,
      message: 'Gallery item added successfully',
      data: newItem
    });
  } catch (error) {
    next(error);
  }
};

const deleteGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (dbState.isDemoMode) {
      const deleted = store.deleteGalleryItem(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      return res.json({ success: true, message: 'Gallery item deleted successfully' });
    }

    const deleted = await GalleryItem.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGallery,
  createGalleryItem,
  deleteGalleryItem
};
