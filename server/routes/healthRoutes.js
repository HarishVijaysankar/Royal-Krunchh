const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

router.get('/health', (req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const database = dbStates[mongoose.connection.readyState] || 'unknown';
  res.status(database === 'connected' ? 200 : 503).json({
    success: database === 'connected',
    message: database === 'connected' ? 'Royal Krunchh API is running' : 'Royal Krunchh API database is not connected',
    database,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
