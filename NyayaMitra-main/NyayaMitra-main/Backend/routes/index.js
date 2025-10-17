var express = require('express');
var router = express.Router();

// Health and welcome endpoint
router.get('/', function(req, res) {
  res.json({
    name: 'NyayaMitra Backend',
    status: 'ok',
    routes: ['/users', '/chat', '/connections', '/nlp', '/laws'],
  });
});

module.exports = router;
