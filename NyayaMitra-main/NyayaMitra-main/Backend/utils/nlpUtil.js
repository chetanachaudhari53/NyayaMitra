const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const MODELS_DIR = path.join(__dirname, '../models/nlp');

if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

async function classifyLegalQuery(text, candidates = [
  'civil law',
  'criminal law',
  'family law',
  'corporate law',
  'tax law',
  'labor law',
  'environmental law',
  'intellectual property',
]) {
  if (!genAI) {
    throw new Error('Gemini API not configured. Set GEMINI_API_KEY.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const candidatesList = candidates.join(', ');
    const prompt = `Classify this legal query into ONE of these categories: ${candidatesList}. Respond with ONLY a JSON object in this format: {"category": "category_name", "score": 0.95}. The score should be between 0 and 1 indicating your confidence.\n\nQuery: ${text}`;

    const result = await model.generateContent(prompt);
    const responseText = result?.response?.text() || '{}';

    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch (_) {
      const match = responseText.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : { category: candidates[0], score: 0.7 };
    }

    return {
      classifications: [{ category: parsed.category, score: parsed.score }],
      topCategory: parsed.category,
      topScore: parsed.score,
      source: 'gemini',
    };
  } catch (err) {
    console.error('Classification error:', err.message);
    throw err;
  }
}

async function extractLegalEntities(text) {
  if (!genAI) {
    throw new Error('Gemini API not configured. Set GEMINI_API_KEY.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Extract legal entities from this text. Respond ONLY with minified JSON matching this structure: { "parties": [], "dates": [], "statutes": [], "sections": [], "obligations": [], "risks": [] }. No markdown, no additional text.\n\nText: ${text}`;

    const result = await model.generateContent(prompt);
    const raw = result?.response?.text() || '{}';

    let entities;
    try {
      entities = JSON.parse(raw);
    } catch (_) {
      const match = raw.match(/\{[\s\S]*\}/);
      entities = match ? JSON.parse(match[0]) : {
        parties: [],
        dates: [],
        statutes: [],
        sections: [],
        obligations: [],
        risks: [],
      };
    }

    return {
      ...entities,
      source: 'gemini',
    };
  } catch (err) {
    console.error('Entity extraction error:', err.message);
    throw err;
  }
}

async function translateToIndianLanguage(text, targetLanguage = 'hi') {
  if (!genAI) {
    throw new Error('Gemini API not configured. Set GEMINI_API_KEY.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const languageMap = {
      hi: 'Hindi',
      mr: 'Marathi',
      ta: 'Tamil',
      te: 'Telugu',
      kn: 'Kannada',
      ml: 'Malayalam',
      bn: 'Bengali',
    };

    const targetLang = languageMap[targetLanguage] || 'Hindi';
    const prompt = `Translate the following legal text to ${targetLang}. Maintain legal terminology accuracy. Respond ONLY with the translation, no additional text.\n\nText:\n${text}`;

    const result = await model.generateContent(prompt);
    return {
      original: text,
      translated: result?.response?.text() || '',
      targetLanguage,
      source: 'gemini',
    };
  } catch (err) {
    console.error('Translation error:', err.message);
    throw err;
  }
}

async function analyzeLegalQuery(query, language = 'en') {
  try {
    const classification = await classifyLegalQuery(query);
    const entities = await extractLegalEntities(query);

    return {
      query,
      language,
      classification,
      entities,
      timestamp: new Date(),
    };
  } catch (err) {
    console.error('Analysis error:', err.message);
    throw err;
  }
}

module.exports = {
  classifyLegalQuery,
  extractLegalEntities,
  translateToIndianLanguage,
  analyzeLegalQuery,
};
