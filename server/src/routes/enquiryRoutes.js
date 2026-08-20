const express = require('express');
const router = express.Router();
const {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
  getDashboardStats
} = require('../controllers/enquiryController');
const { requireAuth } = require('../middleware/auth');

// Public
router.post('/', createEnquiry);

// Protected Admin routes
router.get('/stats', requireAuth, getDashboardStats);
router.get('/', requireAuth, getEnquiries);
router.get('/:id', requireAuth, getEnquiryById);
router.put('/:id/status', requireAuth, updateEnquiryStatus);
router.delete('/:id', requireAuth, deleteEnquiry);

module.exports = router;
