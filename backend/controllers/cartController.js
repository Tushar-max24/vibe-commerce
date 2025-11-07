// cartController.js
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const mongoose = require('mongoose');

// Helper: default mock user id used across app
const MOCK_USER_ID = 'u1';

// GET /api/cart
exports.getCart = async (req, res, next) => {
  try {
    const userId = MOCK_USER_ID;
    const items = await CartItem.find({ userId }).populate('product').lean();
    const formatted = items.map(it => ({
      id: it._id,
      productId: it.product._id,
      name: it.product.name,
      qty: it.qty,
      price: it.product.price
    }));
    const total = formatted.reduce((s, it) => s + it.price * it.qty, 0);
    res.json({ items: formatted, total });
  } catch (err) {
    next(err);
  }
};

// POST /api/cart { productId, qty }
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    const q = Number(qty) || 1;
    if (!productId) return res.status(400).json({ error: 'productId required' });
    if (q < 1) return res.status(400).json({ error: 'qty must be >= 1' });

    // Ensure product exists
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const userId = MOCK_USER_ID;

    // If same product exists in cart for user, increment qty
    let existing = await CartItem.findOne({ userId, product: product._id });
    if (existing) {
      existing.qty += q;
      await existing.save();
      return res.json({ message: 'Cart updated', id: existing._id });
    }

    const cartItem = new CartItem({ product: product._id, qty: q, userId });
    await cartItem.save();
    res.status(201).json({ message: 'Added to cart', id: cartItem._id });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/cart/:id
exports.removeFromCart = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid id' });
    const result = await CartItem.findByIdAndDelete(id);
    if (!result) return res.status(404).json({ error: 'Cart item not found' });
    res.json({ message: 'Removed' });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/cart/:id { qty }
exports.updateQty = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { qty } = req.body;
    const q = Number(qty);
    if (!q || q < 1) return res.status(400).json({ error: 'Invalid qty' });
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid id' });

    const item = await CartItem.findById(id);
    if (!item) return res.status(404).json({ error: 'Cart item not found' });

    item.qty = q;
    await item.save();
    res.json({ message: 'Quantity updated' });
  } catch (err) {
    next(err);
  }
};
