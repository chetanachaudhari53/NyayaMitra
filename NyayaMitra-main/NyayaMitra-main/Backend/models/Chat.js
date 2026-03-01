const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lawyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  messages: [
    {
      sender: { type: String, enum: ['user', 'lawyer', 'bot'], required: true },
      text: { type: String },
      fileUrl: { type: String },
      language: { type: String, enum: ['en', 'hi', 'mr'], default: 'en' },
      citations: [
        {
          lawId: { type: mongoose.Schema.Types.ObjectId, ref: 'Law' },
          act: { type: String },
          section: { type: String },
          title: { type: String },
          snippet: { type: String },
          sourceUrl: { type: String },
        }
      ],
      createdAt: { type: Date, default: Date.now },
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model('Chat', ChatSchema);
