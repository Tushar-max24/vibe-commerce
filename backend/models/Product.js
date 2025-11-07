// Product model
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  // We will use a string id (can be fakestore id or custom)
  externalId: { type: String, default: null }, // id from Fake Store API if present
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
