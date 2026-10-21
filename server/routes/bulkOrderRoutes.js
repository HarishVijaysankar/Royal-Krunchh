const express = require('express');
const router = express.Router();
const {
  createBulkOrder,
  getBulkOrders,
  getBulkOrderById,
  updateOrderStatus,
  deleteBulkOrder,
} = require('../controllers/bulkOrderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { enquiryLimiter } = require('../middleware/rateLimiter');

// Public endpoint to place bulk order enquiry
router.post('/', enquiryLimiter, createBulkOrder);

// Admin-only management endpoints
router.get('/', protect, adminOnly, getBulkOrders);
router.get('/:id', protect, adminOnly, getBulkOrderById);
router.patch('/:id/status', protect, adminOnly, updateOrderStatus);
router.delete('/:id', protect, adminOnly, deleteBulkOrder);

module.exports = router;
