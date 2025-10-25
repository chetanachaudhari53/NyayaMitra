const mongoose = require('mongoose');

const TrainedModelSchema = new mongoose.Schema({
  modelName: { type: String, required: true, unique: true },
  modelType: { type: String, enum: ['classification', 'extraction', 'translation'], required: true },
  modelPath: { type: String, required: true },
  accuracy: { type: Number, default: 0 },
  trainingDate: { type: Date, default: Date.now },
  datasetSource: { type: String, default: 'MILPaC' },
  language: { type: String, enum: ['en', 'hi', 'mr', 'multi'], default: 'multi' },
  version: { type: String, default: '1.0' },
  metadata: {
    totalSamples: { type: Number, default: 0 },
    trainingParams: mongoose.Schema.Types.Mixed,
  },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('TrainedModel', TrainedModelSchema);
