// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

// GET /api/cart
router.get('/', cartController.getCart);

// POST /api/cart
router.post('/', cartController.addToCart);

// DELETE /api/cart/:id
router.delete('/:id', cartController.removeFromCart);

// PATCH /api/cart/:id
router.patch('/:id', cartController.updateQty);

module.exports = router;
