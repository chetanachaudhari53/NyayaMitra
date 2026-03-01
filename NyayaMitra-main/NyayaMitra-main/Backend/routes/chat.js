const express = require('express');
const router = express.Router();
const Chat = require('../models/Chat');
const Law = require('../models/Law');
const jwt = require('jsonwebtoken');
const { HfInference } = require('@huggingface/inference');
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

// Initialize Hugging Face with sanitized API key
const rawHFKey = process.env.HUGGINGFACE_API_KEY;
let hf = null;
if (rawHFKey && typeof rawHFKey === 'string') {
  const sanitized = rawHFKey.trim().replace(/^"|"$/g, '');
  try {
    hf = new HfInference(sanitized);
  } catch (e) {
    console.error('Failed to initialize Hugging Face in chat router:', e?.message || e);
    hf = null;
  }
}

console.log('Hugging Face initialized in chat router?', !!hf);

async function callHFWithRetry(prompt, systemPrompt = "You are NyayaMitra, an AI legal assistant for India.", maxRetries = 3) {
  if (!hf) throw new Error('Hugging Face API not initialized. Check HUGGINGFACE_API_KEY.');
  
  // ordered by preference; more models increase chances of working on free tier
  const models = [
    "Qwen/Qwen2.5-7B-Instruct",
    "microsoft/Phi-3-mini-4k-instruct",
    "meta-llama/Llama-3.2-1B-Instruct",
    "google/gemma-2-2b-it"
  ];

  let lastError;
  
  for (const model of models) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`⏳ Attempting ${model} (retry ${attempt - 1})...`);
        const response = await hf.chatCompletion({
          model: model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt }
          ],
          max_tokens: 1500,
          temperature: 0.7,
          // increase timeout to 60s to avoid intermittent HTTP timeouts on free tier
          requestOptions: { timeout: 60000 }
        });

        if (response?.choices?.[0]?.message?.content) {
          return response.choices[0].message.content;
        }
        throw new Error('Empty response from model');

      } catch (error) {
        lastError = error;
        const statusCode = error.status || error.response?.status;
        const msg = error.message || (error.response && JSON.stringify(error.response.data)) || ''; 

        // treat generic HTTP/provider errors (no status) as retryable network failures
        const isNetworkError = msg.toLowerCase().includes('http error') || msg.toLowerCase().includes('network');

        if ((statusCode === 429 || statusCode >= 500 || (!statusCode && isNetworkError)) && attempt < maxRetries) {
          const baseDelay = statusCode === 503 ? 5000 : 2000;
          const delayMs = Math.min(baseDelay * Math.pow(2, attempt - 1), 20000);
          console.log(`Hugging Face ${statusCode || 'network'} error on ${model}: ${msg.split('\n')[0]}. retrying in ${delayMs}ms`);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }

        console.log(`⚠️  Model ${model} failed on attempt ${attempt}:`);
        console.log(error);
        console.log('Moving to next model if available...');
        break;
      }
    }
  }
  throw lastError;
}

// List all chats for the logged-in user
router.get('/history', auth, async (req, res) => {
  try {
    const chats = await Chat.find({ 
      $or: [
        { user: req.user.id },
        { lawyer: req.user.id }
      ]
    })
      .populate('user lawyer', 'name email role')
      .select('messages user lawyer createdAt updatedAt')
      .sort({ updatedAt: -1 });
    
    // Format for sidebar: id, last message snippet, date, and other person info
    const history = chats.map(c => {
      const lastMsg = c.messages.length > 0 ? c.messages[c.messages.length - 1].text : "Empty chat";
      const otherPerson = req.user.id === c.user?._id.toString() ? c.lawyer : c.user;
      
      return {
        _id: c._id,
        snippet: lastMsg.substring(0, 40) + (lastMsg.length > 40 ? "..." : ""),
        date: c.updatedAt,
        otherPerson: otherPerson ? { name: otherPerson.name, role: otherPerson.role } : { name: "NyayaMitra AI", role: "bot" }
      };
    });
    
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/start', auth, async (req, res) => {
  try {
    console.log('Chat start request from user:', req.user.id);
    const { lawyerId } = req.body;
    const chat = new Chat({ 
      user: req.user.id, 
      lawyer: lawyerId || null, 
      messages: [] 
    });
    await chat.save();
    console.log('Chat created successfully:', chat._id);
    res.status(201).json(chat);
  } catch (err) {
    console.error('Chat start error:', err.message, err.stack);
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

    chat.messages.push({ sender, text: text.trim(), language: language || 'en' });
    await chat.save();

    if (sender === 'user' && !chat.lawyer && hf) {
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
        if (!hf) {
          throw new Error('Hugging Face API not initialized. Check HUGGINGFACE_API_KEY.');
        }
        
        let prompt;
        let citations = [];

        if (lawResults.length > 0) {
          const lawContext = lawResults
            .map((l, i) => `(${i + 1}) ${l.act}${l.section ? ' - Section ' + l.section : ''}${l.title ? ': ' + l.title : ''}\n${(l.text || '').slice(0, 800)}`)
            .join('\n\n');

          prompt = `You are NyayaMitra, an AI legal assistant for India. Respond in ${languageName}. Use only the provided legal context snippets. Cite snippets as [#]. Add a VERY SHORT one-sentence disclaimer at the end.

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
          prompt = `You are NyayaMitra, an AI legal assistant for India. Respond in ${languageName}. Provide a clear, helpful answer based on Indian law. Add a VERY SHORT one-sentence disclaimer at the end.

QUESTION:
${text}`;
        }

        console.log('Calling Hugging Face API with prompt length:', prompt.length);

        const aiText = await callHFWithRetry(prompt, `You are NyayaMitra, an AI legal assistant for India. You must respond in ${languageName}.`);
        
        if (!aiText) {
          throw new Error('Hugging Face returned no text.');
        }
        
        chat.messages.push({ sender: 'bot', text: aiText, citations: citations.length ? citations : undefined, language: targetLanguage });
        await chat.save();

      } catch (e) {
        console.error('Hugging Face error details:', {
          message: e.message,
          status: e.status,
          response: e.response?.data || e.response,
          stack: e.stack
        });
        
        let errorMsg;
        const errorMessage = String(e.message || '').toLowerCase();
        
        if (e.status === 401 || errorMessage.includes('invalid') || errorMessage.includes('unauthorized')) {
          errorMsg = 'AI service configuration error (Invalid API Key). Please check your .env file.';
        } else if (e.status === 429 || errorMessage.includes('rate limit')) {
          errorMsg = 'AI service busy. Free tier limits reached. Please try again in a few seconds.';
        } else if (e.status >= 500) {
          errorMsg = 'AI service temporarily overloaded. Please try again in a moment.';
        } else {
          errorMsg = 'AI service error: ' + (e.message || 'Unknown error');
        }
        
        chat.messages.push({ sender: 'bot', text: errorMsg, language: targetLanguage });
        await chat.save();
      }
    }

    res.json(chat);
  } catch (err) {
    console.error('Chat message endpoint error:', {
      message: err.message,
      stack: err.stack,
      chatId: req.params.chatId,
      sender: req.body?.sender,
      name: err.name,
      code: err.code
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

    if (hf && cleanText.length > 0) {
      try {
        const languageName = mapLanguageCodeToName(language);
        const prompt = `You are NyayaMitra, an AI legal assistant. Summarize the document in ${languageName}, highlighting key points, dates, parties, and obligations:\n\n${cleanText}`;
        const aiText = await callHFWithRetry(prompt, `You are a legal document summarizer. Summarize in ${languageName}.`);
        chat.messages.push({ sender: 'bot', text: aiText || 'AI returned no summary.', language: (language || 'en').toLowerCase() });
      } catch (err) {
        console.error('File upload Hugging Face error:', err.message);
        let errorMsg;
        const errMsg = String(err.message || '').toLowerCase();
        
        if (err.status === 401 || errMsg.includes('invalid') || errMsg.includes('unauthorized')) {
          errorMsg = 'AI summary unavailable (Invalid API Key).';
        } else if (err.status === 429 || errMsg.includes('rate limit')) {
          errorMsg = 'AI summary unavailable (Rate limit reached).';
        } else if (err.status >= 500) {
          errorMsg = 'AI service temporarily overloaded. Please try uploading again.';
        } else {
          errorMsg = 'Could not summarize file. Please try again.';
        }
        chat.messages.push({ sender: 'bot', text: errorMsg, language: (language || 'en').toLowerCase() });
      }
    } else if (!hf) {
      chat.messages.push({ sender: 'bot', text: 'AI not configured. Set HUGGINGFACE_API_KEY to enable summaries.', language: (language || 'en').toLowerCase() });
    } else {
      chat.messages.push({ sender: 'bot', text: 'Uploaded file contained no extractable text.', language: (language || 'en').toLowerCase() });
    }

    await chat.save();
    res.json(chat);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
