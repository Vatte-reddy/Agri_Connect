const mongoose = require('mongoose');

const EscrowWalletSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  amount: Number,
  status: { type: String, enum: ['HELD', 'RELEASED_TO_FARMER', 'REFUNDED'] },
  payment_method: { type: String, enum: ['UPI', 'BANK_TRANSFER', 'MEESEVA_CASH'] }
}, { timestamps: true });

module.exports = mongoose.model('EscrowWallet', EscrowWalletSchema);