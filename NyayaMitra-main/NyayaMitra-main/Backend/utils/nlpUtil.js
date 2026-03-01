const { HfInference } = require('@huggingface/inference');
const fs = require('fs');
const path = require('path');

const rawHFKey = process.env.HUGGINGFACE_API_KEY;
let hf = null;
if (rawHFKey && typeof rawHFKey === 'string') {
  const sanitized = rawHFKey.trim().replace(/^"|"$/g, '');
  try {
    hf = new HfInference(sanitized);
  } catch (e) {
    console.error('Failed to initialize Hugging Face in nlpUtil:', e?.message || e);
    hf = null;
  }
}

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
  if (!hf) {
    throw new Error('Hugging Face API not configured. Set HUGGINGFACE_API_KEY.');
  }

  try {
    const candidatesList = candidates.join(', ');
    const prompt = `Classify this legal query into ONE of these categories: ${candidatesList}. Respond with ONLY a JSON object in this format: {"category": "category_name", "score": 0.95}. The score should be between 0 and 1 indicating your confidence.\n\nQuery: ${text}`;

    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: "You are a legal classification assistant. Respond only in JSON." },
        { role: "user", content: prompt }
      ]
    });

    const responseText = response.choices[0].message.content || '{}';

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
      source: 'huggingface',
    };
  } catch (err) {
    console.error('Classification error:', err.message);
    throw err;
  }
}

async function extractLegalEntities(text) {
  if (!hf) {
    throw new Error('Hugging Face API not configured. Set HUGGINGFACE_API_KEY.');
  }

  try {
    const prompt = `Extract legal entities from this text. Respond ONLY with minified JSON matching this structure: { "parties": [], "dates": [], "statutes": [], "sections": [], "obligations": [], "risks": [] }. No markdown, no additional text.\n\nText: ${text}`;

    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: "You are a legal entity extraction assistant. Respond only in JSON." },
        { role: "user", content: prompt }
      ]
    });

    const raw = response.choices[0].message.content || '{}';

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
      source: 'huggingface',
    };
  } catch (err) {
    console.error('Entity extraction error:', err.message);
    throw err;
  }
}

async function translateToIndianLanguage(text, targetLanguage = 'hi') {
  if (!hf) {
    throw new Error('Hugging Face API not configured. Set HUGGINGFACE_API_KEY.');
  }

  try {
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

    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: `You are a legal translator to ${targetLang}.` },
        { role: "user", content: prompt }
      ]
    });

    return {
      original: text,
      translated: response.choices[0].message.content || '',
      targetLanguage,
      source: 'huggingface',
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
