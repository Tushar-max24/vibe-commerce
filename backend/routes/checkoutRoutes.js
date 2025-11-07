// routes/checkoutRoutes.js
const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');

// POST /api/checkout
router.post('/', checkoutController.checkout);

// GET /api/checkout/receipts  (optional)
router.get('/receipts', checkoutController.getReceipts);

module.exports = router;
