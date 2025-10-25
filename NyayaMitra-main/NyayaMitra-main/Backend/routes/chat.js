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
    const decoded = jwt.verify(token, 'NyayaMitra_secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

console.log('Gemini initialized?', !!genAI);

function extractTextFromGeminiResponse(result) {
  if (typeof result?.text === 'function') {
    return result.text();
  }
  if (typeof result?.response?.text === 'function') {
    return result.response.text();
  }
  if (result?.response?.candidates?.[0]?.content?.parts?.[0]?.text) {
    return result.response.candidates[0].content.parts[0].text;
  }
  return null;
}

async function callGeminiWithRetry(model, prompt, maxRetries = 3) {
  let lastError;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      return result;
    } catch (error) {
      lastError = error;
      const statusCode = error.status || error.response?.status;
      
      if (statusCode === 503 && attempt < maxRetries) {
        const delayMs = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
        console.log(`Gemini 503 error. Retry ${attempt}/${maxRetries} in ${delayMs}ms...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      } else {
        throw error;
      }
    }
  }
  throw lastError;
}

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

router.post('/:chatId/message', auth, async (req, res) => {
  try {
    const { text, sender, language } = req.body;
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ message: 'Message text is required' });
    }
    
    if (!sender || !['user', 'lawyer', 'bot'].includes(sender)) {
      return res.status(400).json({ message: 'Valid sender is required (user, lawyer, or bot)' });
    }
    
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });

    chat.messages.push({ sender, text: text.trim() });
    await chat.save();

    if (sender === 'user' && !chat.lawyer && genAI) {
      const targetLanguage = (language || 'en').toLowerCase();
      const languageName = mapLanguageCodeToName(targetLanguage);

      let lawResults = [];
      try {
        const filters = {};
        if (['en', 'hi', 'mr'].includes(targetLanguage)) filters.language = targetLanguage;
        lawResults = await Law.find(
          { $text: { $search: text }, ...filters },
          { score: { $meta: 'textScore' }, act: 1, section: 1, title: 1, text: 1, sourceUrl: 1 }
        ).sort({ score: { $meta: 'textScore' } }).limit(5).catch(() => []);
      } catch (lawError) {
        console.log('Law search failed, continuing without legal context:', lawError.message);
        lawResults = [];
      }

      try {
        if (!genAI) {
          throw new Error('Gemini API not initialized. Check GEMINI_API_KEY.');
        }
        
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        let prompt;
        let citations = [];

        if (lawResults.length > 0) {
          const lawContext = lawResults
            .map((l, i) => `(${i + 1}) ${l.act}${l.section ? ' - Section ' + l.section : ''}${l.title ? ': ' + l.title : ''}\n${(l.text || '').slice(0, 800)}`)
            .join('\n\n');

          prompt = `You are NyayaMitra, an AI legal assistant for India. Always respond in ${languageName}. Use only the provided legal context snippets. Cite snippets as [#].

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
          prompt = `You are NyayaMitra, an AI legal assistant for India. Always respond in ${languageName}. Provide a clear, helpful answer based on Indian law and best practices. Include a short one-line disclaimer. If outside Indian law, mention that.

QUESTION:
${text}`;
        }

        console.log('Calling Gemini API with prompt length:', prompt.length);

        const result = await callGeminiWithRetry(model, prompt);
        
        if (!result) {
          throw new Error('Gemini returned no response object');
        }
        
        const aiText = extractTextFromGeminiResponse(result) || 'Gemini returned no text.';
        
        if (!aiText || aiText.length === 0) {
          throw new Error('Could not extract text from Gemini response');
        }
        
        chat.messages.push({ sender: 'bot', text: aiText, citations: citations.length ? citations : undefined });
        await chat.save();

      } catch (e) {
        console.error('Gemini error details:', {
          message: e.message,
          status: e.status,
          stack: e.stack
        });
        const errorMsg = e.status === 503 
          ? 'AI service temporarily overloaded. Please try again in a moment.' 
          : (e.message && e.message.includes('GEMINI_API_KEY'))
          ? 'AI service not configured properly.'
          : 'AI service error. Please try again later.';
        chat.messages.push({ sender: 'bot', text: errorMsg });
        await chat.save();
      }
    }

    res.json(chat);
  } catch (err) {
    console.error('Chat message endpoint error:', {
      message: err.message,
      stack: err.stack,
      chatId: req.params.chatId,
      sender: req.body?.sender
    });
    res.status(500).json({ 
      message: 'Could not send message', 
      error: err.message,
      details: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
});

router.get('/:chatId', auth, async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId).populate('user lawyer', 'name email role');
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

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
  limits: { fileSize: 10 * 1024 * 1024 },
});

function mapUiLanguageToTesseract(uiLanguage) {
  const normalized = String(uiLanguage || 'en').toLowerCase();
  if (normalized === 'hi') return 'hin';
  if (normalized === 'mr') return 'mar';
  return 'eng';
}

function mapLanguageCodeToName(langCode) {
  const normalized = String(langCode || 'en').toLowerCase();
  if (normalized === 'hi') return 'Hindi';
  if (normalized === 'mr') return 'Marathi';
  return 'English';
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
      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        const languageName = mapLanguageCodeToName(language);
        const prompt = `You are NyayaMitra, an AI legal assistant. Summarize the document in ${languageName}, highlighting key points, dates, parties, and obligations:\n\n${cleanText}`;
        const result = await callGeminiWithRetry(model, prompt);
        const aiText = extractTextFromGeminiResponse(result) || 'AI returned no summary.';
        chat.messages.push({ sender: 'bot', text: aiText });
      } catch (err) {
        console.error('File upload Gemini error:', err.message);
        const errorMsg = err.status === 503
          ? 'AI service temporarily overloaded. Please try uploading again.'
          : 'Could not summarize file. Please try again.';
        chat.messages.push({ sender: 'bot', text: errorMsg });
      }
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
