// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products
router.get('/', productController.getProducts);

// GET /api/products/seed  -> seeds DB (use once)
router.get('/seed', productController.seedFromFakeStore);

module.exports = router;
