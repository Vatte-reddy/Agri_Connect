const mongoose = require('mongoose');

const ConsumerProfileSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  address: String,
  subscription_active: Boolean
}, { timestamps: true });

module.exports = mongoose.model('ConsumerProfile', ConsumerProfileSchema);