const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  price: { type: Number, required: true },
  clientName: { type: String },
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['completed','pending'], default: 'pending' },
  project: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Sale', SaleSchema);
