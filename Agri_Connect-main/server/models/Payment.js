const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  amount: Number,
  payment_method: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model('Payment', PaymentSchema);