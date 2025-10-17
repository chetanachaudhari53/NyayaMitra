const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Law = require('../models/Law');
require('dotenv').config();

function parseArgs(argv) {
  const args = { file: null, language: null, replace: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--file' || a === '-f') {
      args.file = argv[++i];
    } else if (a === '--language' || a === '-l') {
      args.language = argv[++i];
    } else if (a === '--replace' || a === '-r') {
      args.replace = true;
    }
  }
  return args;
}

function normalizeArray(maybeArrayOrObject) {
  if (Array.isArray(maybeArrayOrObject)) return maybeArrayOrObject;
  if (maybeArrayOrObject && Array.isArray(maybeArrayOrObject.laws)) return maybeArrayOrObject.laws;
  throw new Error('Input JSON must be an array of laws or { "laws": [...] }');
}

function normalizeLaw(raw, defaultLanguage) {
  const law = {
    act: raw.act || raw.Act || '',
    section: raw.section || raw.Section || undefined,
    title: raw.title || raw.Title || undefined,
    text: raw.text || raw.Text || '',
    year: raw.year || raw.Year || undefined,
    chapter: raw.chapter || raw.Chapter || undefined,
    tags: raw.tags || raw.Tags || [],
    sourceUrl: raw.sourceUrl || raw.SourceUrl || raw.url || undefined,
    language: raw.language || defaultLanguage || 'en',
  };

  law.act = String(law.act).trim();
  if (!law.act) throw new Error('Each law must include an "act"');
  law.text = String(law.text || '').trim();
  if (!law.text) throw new Error(`Law entry for act ${law.act} is missing "text"`);
  if (law.section != null) law.section = String(law.section);
  if (law.title != null) law.title = String(law.title);
  if (law.chapter != null) law.chapter = String(law.chapter);
  if (!Array.isArray(law.tags)) law.tags = String(law.tags || '').split(',').map(t => t.trim()).filter(Boolean);

  return law;
}

async function run() {
  const args = parseArgs(process.argv);
  const inputPath = args.file ? path.resolve(process.cwd(), args.file) : null;
  if (!inputPath) {
    console.error('Usage: node scripts/importLawsFromJson.js --file ./data/laws.json [--language en] [--replace]');
    process.exit(1);
  }

  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nyayamitra';
  await mongoose.connect(uri);

  const raw = fs.readFileSync(inputPath, 'utf8');
  const parsed = JSON.parse(raw);
  const entriesRaw = normalizeArray(parsed);

  const entries = [];
  for (const item of entriesRaw) {
    try {
      entries.push(normalizeLaw(item, args.language));
    } catch (e) {
      console.warn('Skipping invalid entry:', e.message);
    }
  }
  if (entries.length === 0) {
    console.error('No valid law entries found to import.');
    process.exit(1);
  }

  if (args.replace) {
    await Law.deleteMany({});
  } else {
    const acts = [...new Set(entries.map(e => e.act))];
    await Law.deleteMany({ act: { $in: acts } });
  }

  await Law.insertMany(entries, { ordered: false });
  console.log(`Imported ${entries.length} law entries from ${path.basename(inputPath)}`);
  await mongoose.disconnect();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
