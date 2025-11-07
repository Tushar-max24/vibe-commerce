// seed.js — populate DB with initial products and a mock user.
// Usage: npm run seed
require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const axios = require('axios');

const seed = async () => {
  try {
    await connectDB();
    // attempt to fetch Fake Store API
    try {
      const res = await axios.get('https://fakestoreapi.com/products?limit=8', { timeout: 5000 });
      const products = res.data.map(p => ({
        externalId: String(p.id),
        name: p.title,
        price: Number(p.price),
        description: p.description,
        image: p.image
      }));
      await Product.deleteMany({});
      await Product.insertMany(products);
      console.log('Seeded products from Fake Store API');
    } catch (err) {
      console.log('Fake Store API failed — seeding fallback products');
      const fallback = [
        { name: 'Vibe T-Shirt', price: 19.99, description: 'Comfort tee' },
        { name: 'Vibe Hoodie', price: 39.99, description: 'Warm hoodie' },
        { name: 'Vibe Cap', price: 12.49, description: 'Stylish cap' },
        { name: 'Vibe Mug', price: 8.99, description: 'Ceramic mug' },
        { name: 'Vibe Sticker Pack', price: 3.99, description: 'Set of stickers' }
      ];
      await Product.deleteMany({});
      await Product.insertMany(fallback);
    }

    // create mock user
    const mockUser = { userId: 'u1', name: 'Mock User', email: 'mockuser@example.com' };
    await User.updateOne({ userId: mockUser.userId }, { $set: mockUser }, { upsert: true });
    console.log('Mock user inserted / updated');

    console.log('Seeding complete. You can start the server.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
