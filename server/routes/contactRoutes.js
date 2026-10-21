const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  updateContactStatus,
  deleteContact,
} = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { enquiryLimiter } = require('../middleware/rateLimiter');

// Public contact submission
router.post('/', enquiryLimiter, submitContact);

// Admin-only contact management
router.get('/', protect, adminOnly, getContacts);
router.patch('/:id/status', protect, adminOnly, updateContactStatus);
router.delete('/:id', protect, adminOnly, deleteContact);

module.exports = router;
