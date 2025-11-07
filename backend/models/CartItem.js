// CartItem model
const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, required: true, min: 1 },
  userId: { type: String, required: true } // mock user id string
}, { timestamps: true });

module.exports = mongoose.model('CartItem', CartItemSchema);
