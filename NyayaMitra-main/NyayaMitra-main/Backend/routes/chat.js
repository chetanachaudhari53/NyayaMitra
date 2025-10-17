const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const Law = require('../models/Law');
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const Tesseract = require('tesseract.js');

// ------------------- Auth Middleware -------------------
function getTokenFromReq(req) {
  const header = req.headers['authorization'];
  if (header && header.startsWith('Bearer ')) return header.replace('Bearer ', '');
  if (req.cookies && req.cookies.token) return req.cookies.token;
  return null;
}

function auth(req, res, next) {
  const token = getTokenFromReq(req);
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token, 'nyayamitra_secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// ------------------- Gemini Initialization -------------------
const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

console.log('Gemini initialized?', !!genAI);

// ------------------- Chat Start -------------------
router.post('/start', auth, async (req, res) => {
  try {
    const { lawyerId } = req.body;
    const chat = new Chat({ user: req.user.id, lawyer: lawyerId || null, messages: [] });
    await chat.save();
    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ------------------- Send Message -------------------
router.post('/:chatId/message', auth, async (req, res) => {
  try {
    const { text, sender, language } = req.body;
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    chat.messages.push({ sender, text });
    await chat.save();

    if (sender === 'user' && !chat.lawyer && genAI) {
      const targetLanguage = (language || 'en').toLowerCase();

      // Retrieve relevant laws
      const filters = {};
      if (['en', 'hi', 'mr'].includes(targetLanguage)) filters.language = targetLanguage;
      const lawResults = await Law.find(
        { $text: { $search: text }, ...filters },
        { score: { $meta: 'textScore' }, act: 1, section: 1, title: 1, text: 1, sourceUrl: 1 }
      ).sort({ score: { $meta: 'textScore' } }).limit(5);

      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        let prompt;
        let citations = [];

        if (lawResults.length > 0) {
          const lawContext = lawResults
            .map((l, i) => `(${i + 1}) ${l.act}${l.section ? ' - Section ' + l.section : ''}${l.title ? ': ' + l.title : ''}\n${(l.text || '').slice(0, 800)}`)
            .join('\n\n');

          prompt = `You are NyayaMitra, an AI legal assistant for India. Respond in ${targetLanguage}. Use only the provided legal context snippets. Cite snippets as [#].

USER QUESTION:
${text}

LEGAL CONTEXT SNIPPETS:
${lawContext}`;

          citations = lawResults.map((l, i) => ({
            lawId: l._id,
            act: l.act,
            section: l.section,
            title: l.title,
            snippet: (l.text || '').slice(0, 200),
            sourceUrl: l.sourceUrl,
          }));
        } else {
          prompt = `You are NyayaMitra, an AI legal assistant for India. Respond in ${targetLanguage}. Provide a clear, helpful answer based on Indian law and best practices. Include a short one-line disclaimer. If outside Indian law, mention that.

QUESTION:
${text}`;
        }

        console.log('Prompt sent to Gemini:', prompt.slice(0, 500) + '...');

        const result = await model.generateContent(prompt);
        console.log('Raw Gemini response:', result);

        const aiText = result?.response?.text?.() || 'Gemini returned no text.';
        chat.messages.push({ sender: 'bot', text: aiText, citations: citations.length ? citations : undefined });
        await chat.save();

      } catch (e) {
        console.error('Gemini error:', e.message);
        chat.messages.push({ sender: 'bot', text: 'AI service error. Please try again later.' });
        await chat.save();
      }
    }

    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ------------------- Get Chat -------------------
router.get('/:chatId', auth, async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId).populate('user lawyer', 'name email role');
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ------------------- File Upload & Summary -------------------
const uploadStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

function mapUiLanguageToTesseract(uiLanguage) {
  const normalized = String(uiLanguage || 'en').toLowerCase();
  if (normalized === 'hi') return 'hin';
  if (normalized === 'mr') return 'mar';
  return 'eng';
}

async function ocrImage(absPath, tessLang) {
  const { data } = await Tesseract.recognize(absPath, tessLang || 'eng');
  return data?.text || '';
}

async function extractTextFromFile(absPath, originalName, uiLanguage) {
  const ext = path.extname(originalName).toLowerCase();
  const imageExts = new Set(['.png', '.jpg', '.jpeg', '.webp', '.bmp', '.tif', '.tiff']);
  if (imageExts.has(ext)) return await ocrImage(absPath, mapUiLanguageToTesseract(uiLanguage));
  if (ext === '.pdf') {
    const data = await pdfParse(fs.readFileSync(absPath));
    return data.text;
  }
  if (ext === '.docx') {
    const result = await mammoth.extractRawText({ path: absPath });
    return result.value;
  }
  return fs.readFileSync(absPath, 'utf8');
}

router.post('/:chatId/upload', auth, upload.single('file'), async (req, res) => {
  try {
    const { language } = req.body;
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const absPath = req.file.path;
    const publicUrl = `/uploads/${path.basename(absPath)}`;
    const originalName = req.file.originalname;

    chat.messages.push({ sender: 'user', text: `Uploaded file: ${originalName}`, fileUrl: publicUrl });

    const extractedText = await extractTextFromFile(absPath, originalName, language);
    const cleanText = (extractedText || '').trim();

    if (genAI && cleanText.length > 0) {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const prompt = `You are NyayaMitra, an AI legal assistant. Summarize the document in ${language || 'en'}, highlighting key points, dates, parties, and obligations:\n\n${cleanText}`;
      const result = await model.generateContent(prompt);
      const aiText = result?.response?.text?.() || 'AI returned no summary.';
      chat.messages.push({ sender: 'bot', text: aiText });
    } else if (!genAI) {
      chat.messages.push({ sender: 'bot', text: 'AI not configured. Set GEMINI_API_KEY to enable summaries.' });
    } else {
      chat.messages.push({ sender: 'bot', text: 'Uploaded file contained no extractable text.' });
    }

    await chat.save();
    res.json(chat);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
