const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { auth } = require('./users');

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

// Summarize arbitrary text
router.post('/summarize', auth, async (req, res) => {
  try {
    const { text, language = 'en', maxSentences = 5 } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });
    if (!genAI) return res.status(503).json({ message: 'AI not configured. Set GEMINI_API_KEY.' });

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = `Summarize the following text in ${language}. Limit to about ${maxSentences} sentences. Be clear and neutral.\n\nTEXT:\n${text}`;
    const result = await model.generateContent(prompt);
    const summary = result?.response?.text() || '';
    return res.json({ summary });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Extract key legal entities
router.post('/entities', auth, async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });
    if (!genAI) return res.status(503).json({ message: 'AI not configured. Set GEMINI_API_KEY.' });

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = `Extract legal entities from the text below. Respond ONLY with minified JSON, no markdown, matching this TypeScript type:\n\n type Extracted = { parties: string[]; dates: string[]; statutes: string[]; sections: string[]; obligations: string[]; risks: string[]; };\n\nText language: ${language}.\n\nTEXT:\n${text}`;
    const result = await model.generateContent(prompt);
    const raw = result?.response?.text() || '{}';
    // Try to parse the JSON result safely
    let entities;
    try {
      entities = JSON.parse(raw);
    } catch (_) {
      // Attempt to extract JSON substring
      const match = raw.match(/\{[\s\S]*\}/);
      entities = match ? JSON.parse(match[0]) : {};
    }
    return res.json({ entities });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
