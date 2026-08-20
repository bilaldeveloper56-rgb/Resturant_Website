const express = require('express');
const router = express.Router();
const { getSettings, updateSettings, resetDemoData } = require('../controllers/settingsController');
const { requireAuth } = require('../middleware/auth');

router.get('/', getSettings);
router.put('/', requireAuth, updateSettings);
router.post('/reset-demo', requireAuth, resetDemoData);

module.exports = router;
