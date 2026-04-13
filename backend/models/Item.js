const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  condition: { type: String, enum: ['new', 'excellent', 'good', 'fair'], required: true },
  pricePerDay: { type: Number, required: true },
  location: {
    city: { type: String, required: true },
    coordinates: { type: [Number], index: '2dsphere' } // [long, lat]
  },
  images: [{ type: String }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  availability: [{
    startDate: Date,
    endDate: Date
  }],
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
