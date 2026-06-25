const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  buyer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  crop_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' },
  quantity: Number,
  total_price: Number,
  status: { type: String, enum: ['PENDING', 'PAID_ESCROW', 'IN_TRANSIT', 'DELIVERED', 'DISPUTED'] }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);