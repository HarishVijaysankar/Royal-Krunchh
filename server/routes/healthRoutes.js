const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Royal Krunchh API is running',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
