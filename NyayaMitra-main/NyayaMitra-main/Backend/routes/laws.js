const express = require('express');
const router = express.Router();
const Law = require('../models/Law');
const { auth } = require('./users');

// Create or bulk insert laws (admin only in future; for now allow authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const payload = req.body;
    if (Array.isArray(payload)) {
      const docs = await Law.insertMany(payload, { ordered: false });
      return res.status(201).json({ count: docs.length });
    }
    const law = await Law.create(payload);
    return res.status(201).json(law);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create laws', error: err.message });
  }
});

// Simple text search across acts/sections/text
router.get('/search', async (req, res) => {
  try {
    const { q, limit = 10, language, act } = req.query;
    if (!q || String(q).trim().length === 0) return res.status(400).json({ message: 'q is required' });

    const filters = {};
    if (language) filters.language = language;
    if (act) filters.act = act;

    const results = await Law.find(
      { $text: { $search: q }, ...filters },
      { score: { $meta: 'textScore' }, act: 1, section: 1, title: 1, text: 1, sourceUrl: 1, year: 1, chapter: 1, language: 1 }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(Math.min(Number(limit) || 10, 50));

    return res.json({ results });
  } catch (err) {
    return res.status(500).json({ message: 'Search failed', error: err.message });
  }
});

// Get single law by id
router.get('/:id', async (req, res) => {
  try {
    const law = await Law.findById(req.params.id);
    if (!law) return res.status(404).json({ message: 'Not found' });
    return res.json(law);
  } catch (err) {
    return res.status(500).json({ message: 'Error', error: err.message });
  }
});

module.exports = router;
