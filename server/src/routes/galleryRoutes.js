const express = require('express');
const router = express.Router();
const {
  getGallery,
  createGalleryItem,
  deleteGalleryItem
} = require('../controllers/galleryController');
const { requireAuth } = require('../middleware/auth');

router.get('/', getGallery);
router.post('/', requireAuth, createGalleryItem);
router.delete('/:id', requireAuth, deleteGalleryItem);

module.exports = router;
