const mongoose = require('mongoose');

const OTPSchema = new mongoose.Schema({
  phone: { type: String, required: true },
  otp: { type: String, required: true },
  expires_at: { type: Date, required: true },
  channel: { type: String, enum: ['SMS', 'IVR'] }
}, { timestamps: true });

module.exports = mongoose.model('OTP', OTPSchema);