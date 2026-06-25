const mongoose = require('mongoose');

const FarmerProfileSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  village: String,
  land_size_acres: Number,
  verified_by_agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('FarmerProfile', FarmerProfileSchema);