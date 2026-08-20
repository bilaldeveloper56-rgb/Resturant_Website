const express = require('express');
const router = express.Router();
const {
  getMenu,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require('../controllers/menuController');
const { requireAuth } = require('../middleware/auth');

router.get('/', getMenu);
router.get('/:id', getMenuItemById);
router.post('/', requireAuth, createMenuItem);
router.put('/:id', requireAuth, updateMenuItem);
router.delete('/:id', requireAuth, deleteMenuItem);

module.exports = router;
