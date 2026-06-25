const mongoose = require('mongoose');

const ContractFarmAgreementSchema = new mongoose.Schema({
  enterprise_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  farmer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  crop_type: String,
  agreed_price_per_kg: Number,
  quantity_kg: Number,
  status: { type: String, enum: ['PROPOSED', 'ACCEPTED', 'COMPLETED', 'CANCELLED'] }
}, { timestamps: true });

module.exports = mongoose.model('ContractFarmAgreement', ContractFarmAgreementSchema);