// Mongoose model for storing scan history
const mongoose = require('mongoose');

const ScanSchema = new mongoose.Schema({
  url: { type: String, required: true },
  score: { type: Number, required: true },
  riskLevel: { type: String, required: true },
  reasons: { type: [String], default: [] },
  warning: { type: String },
  meta: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scan', ScanSchema);
