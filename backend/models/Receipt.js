// Receipt model — stores checkout receipts
const mongoose = require('mongoose');

const ReceiptSchema = new mongoose.Schema({
  receiptId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  items: [{ productId: String, name: String, price: Number, qty: Number }],
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Receipt', ReceiptSchema);
