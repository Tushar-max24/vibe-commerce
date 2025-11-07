// productController.js
const axios = require('axios');
const Product = require('../models/Product');

// GET /api/products
exports.getProducts = async (req, res, next) => {
  try {
    // Return all products from DB
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    res.json(products.map(p => ({
      id: p._id,
      externalId: p.externalId,
      name: p.name,
      price: p.price,
      description: p.description,
      image: p.image
    })));
  } catch (err) {
    next(err);
  }
};

// Optional: fetch from Fake Store API and store if DB empty
exports.seedFromFakeStore = async (req, res, next) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) {
      return res.json({ message: 'Already seeded', count });
    }

    // Attempt to fetch Fake Store API
    try {
      const response = await axios.get('https://fakestoreapi.com/products?limit=10', { timeout: 5000 });
      const data = response.data;
      const docs = data.map(item => ({
        externalId: String(item.id),
        name: item.title,
        price: Number(item.price),
        description: item.description,
        image: item.image
      }));
      await Product.insertMany(docs);
      return res.json({ message: 'Seeded from Fake Store API', inserted: docs.length });
    } catch (err) {
      // fallback to hardcoded items
      const fallback = [
        { name: 'Vibe T-Shirt', price: 19.99, description: 'Comfort tee', image: '' },
        { name: 'Vibe Hoodie', price: 39.99, description: 'Warm hoodie', image: '' },
        { name: 'Vibe Cap', price: 12.49, description: 'Stylish cap', image: '' },
        { name: 'Vibe Mug', price: 8.99, description: 'Ceramic mug', image: '' },
        { name: 'Vibe Sticker Pack', price: 3.99, description: 'Set of stickers', image: '' }
      ];
      await Product.insertMany(fallback);
      return res.json({ message: 'Fake store unreachable — seeded fallback', inserted: fallback.length });
    }
  } catch (err) {
    next(err);
  }
};
