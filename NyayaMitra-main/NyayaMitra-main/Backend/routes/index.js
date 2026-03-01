var express = require('express');
var router = express.Router();

// Health and welcome endpoint
router.get('/', function(req, res) {
  res.json({
    name: 'NyayaMitra Backend',
    status: 'ok',
    timestamp: new Date().toISOString(),
    routes: ['/users', '/chat', '/connections', '/nlp', '/laws'],
  });
});

// Test endpoint to verify backend is running
router.get('/health', function(req, res) {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;
