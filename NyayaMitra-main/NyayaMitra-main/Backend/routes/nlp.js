const express = require('express');
const router = express.Router();
const { HfInference } = require('@huggingface/inference');
const { auth } = require('./users');
const nlpUtil = require('../utils/nlpUtil');
const TrainedModel = require('../models/TrainedModel');

const rawHFKey = process.env.HUGGINGFACE_API_KEY;
let hf = null;
if (rawHFKey && typeof rawHFKey === 'string') {
  const sanitized = rawHFKey.trim().replace(/^"|"$/g, '');
  try {
    hf = new HfInference(sanitized);
  } catch (e) {
    console.error('Failed to initialize Hugging Face in nlp router:', e?.message || e);
    hf = null;
  }
}

router.post('/summarize', auth, async (req, res) => {
  try {
    const { text, language = 'en', maxSentences = 5 } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });
    if (!hf) return res.status(503).json({ message: 'AI not configured. Set HUGGINGFACE_API_KEY.' });

    const prompt = `Summarize the following legal text in ${language}. Limit to about ${maxSentences} sentences. Be clear and neutral.\n\nTEXT:\n${text}`;
    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [{ role: "user", content: prompt }]
    });
    
    const summary = response.choices[0].message.content || '';
    return res.json({ summary });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/entities', auth, async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });
    if (!hf) return res.status(503).json({ message: 'AI not configured. Set HUGGINGFACE_API_KEY.' });

    const prompt = `Extract legal entities from the text below. Respond ONLY with minified JSON, no markdown, matching this TypeScript type:\n\n type Extracted = { parties: string[]; dates: string[]; statutes: string[]; sections: string[]; obligations: string[]; risks: string[]; };\n\nText language: ${language}.\n\nTEXT:\n${text}`;
    
    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [{ role: "user", content: prompt }]
    });

    const raw = response.choices[0].message.content || '{}';
    let entities;
    try {
      entities = JSON.parse(raw);
    } catch (_) {
      const match = raw.match(/\{[\s\S]*\}/);
      entities = match ? JSON.parse(match[0]) : {};
    }
    return res.json({ entities });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/classify', auth, async (req, res) => {
  try {
    const { text, candidates, language = 'en' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });

    const result = await nlpUtil.classifyLegalQuery(
      text,
      candidates || ['civil law', 'criminal law', 'family law', 'corporate law', 'tax law', 'labor law']
    );

    return res.json({
      query: text,
      language,
      classification: result,
      model: result.source || 'transformers.js',
    });
  } catch (err) {
    console.error('Classification error:', err.message);
    return res.status(500).json({ message: 'Classification failed', error: err.message });
  }
});

router.post('/extract-entities', auth, async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });

    const entities = await nlpUtil.extractLegalEntities(text);

    return res.json({
      text,
      language,
      entities,
      model: entities.source || 'transformers.js',
    });
  } catch (err) {
    console.error('Entity extraction error:', err.message);
    return res.status(500).json({ message: 'Entity extraction failed', error: err.message });
  }
});

router.post('/translate', auth, async (req, res) => {
  try {
    const { text, targetLanguage = 'hi' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });
    if (!hf) return res.status(503).json({ message: 'Translation not available. Set HUGGINGFACE_API_KEY.' });

    const result = await nlpUtil.translateToIndianLanguage(text, targetLanguage);

    return res.json(result);
  } catch (err) {
    console.error('Translation error:', err.message);
    return res.status(500).json({ message: 'Translation failed', error: err.message });
  }
});

router.post('/analyze', auth, async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text || text.trim().length === 0) return res.status(400).json({ message: 'Text is required' });

    const result = await nlpUtil.analyzeLegalQuery(text, language);

    return res.json(result);
  } catch (err) {
    console.error('Analysis error:', err.message);
    return res.status(500).json({ message: 'Analysis failed', error: err.message });
  }
});

router.get('/models', auth, async (req, res) => {
  try {
    const models = await TrainedModel.find({ isActive: true });

    return res.json({
      count: models.length,
      models: models.map(m => ({
        id: m._id,
        name: m.modelName,
        type: m.modelType,
        accuracy: m.accuracy,
        language: m.language,
        trainingDate: m.trainingDate,
        datasetSource: m.datasetSource,
      })),
    });
  } catch (err) {
    console.error('Models fetch error:', err.message);
    return res.status(500).json({ message: 'Failed to fetch models', error: err.message });
  }
});

router.get('/models/:modelId', auth, async (req, res) => {
  try {
    const model = await TrainedModel.findById(req.params.modelId);
    if (!model) return res.status(404).json({ message: 'Model not found' });

    return res.json(model);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
