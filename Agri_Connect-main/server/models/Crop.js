const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
  farmer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  quantity_kg: Number,
  price_per_kg: Number,
  image_url: String,
  type: String, // Category: Grains, Vegetables, Fruits, Leafy
  listed_via: { type: String, enum: ['APP', 'IVR', 'MEESEVA'] },
  status: { type: String, enum: ['AVAILABLE', 'BIDDING', 'SOLD'] }
}, { timestamps: true });

module.exports = mongoose.model('Crop', CropSchema);