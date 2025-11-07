// checkoutController.js
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const Receipt = require('../models/Receipt');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

// Mock user id — we created a mock user in seed
const MOCK_USER_ID = 'u1';

// POST /api/checkout { name, email }
// This endpoint will accept a checkout for current user's cart
exports.checkout = async (req, res, next) => {
  try {
    const userId = MOCK_USER_ID;
    const { name, email } = req.body;

    if (!name || !email) return res.status(400).json({ error: 'name and email required' });

    // Optionally update mock user record
    await User.updateOne({ userId }, { name, email }, { upsert: true });

    // Load cart items
    const cartItems = await CartItem.find({ userId }).populate('product').lean();
    if (!cartItems.length) return res.status(400).json({ error: 'Cart is empty' });

    const items = cartItems.map(ci => ({
      productId: String(ci.product._id),
      name: ci.product.name,
      price: ci.product.price,
      qty: ci.qty
    }));
    const total = items.reduce((s, it) => s + it.price * it.qty, 0);

    // Create receipt
    const receiptId = uuidv4();
    const receipt = new Receipt({
      receiptId,
      userId,
      items,
      total
    });
    await receipt.save();

    // Clear cart
    await CartItem.deleteMany({ userId });

    res.json({ message: 'Checkout success', receipt: { receiptId, userId, items, total, createdAt: receipt.createdAt } });
  } catch (err) {
    next(err);
  }
};

// Optionally: GET /api/checkout/receipts to view receipts (not required but helpful)
exports.getReceipts = async (req, res, next) => {
  try {
    const receipts = await Receipt.find().sort({ createdAt: -1 }).lean();
    res.json(receipts);
  } catch (err) {
    next(err);
  }
};
