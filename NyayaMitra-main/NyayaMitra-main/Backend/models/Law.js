const mongoose = require('mongoose');

const LawSchema = new mongoose.Schema({
  act: { type: String, required: true },
  section: { type: String },
  title: { type: String },
  text: { type: String, required: true },
  year: { type: Number },
  chapter: { type: String },
  tags: [{ type: String }],
  sourceUrl: { type: String },
  language: { type: String, enum: ['en', 'hi', 'mr'], default: 'en' },
}, { timestamps: true });

// Text index for simple semantic search
LawSchema.index(
  { text: 'text', title: 'text', act: 'text', section: 'text', tags: 'text' },
  {
    weights: { text: 10, title: 6, section: 5, act: 4, tags: 3 },
    name: 'LawTextIndex',
  }
);

module.exports = mongoose.model('Law', LawSchema);
