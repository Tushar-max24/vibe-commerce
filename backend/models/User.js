// Mock user model for DB persistence
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true }, // e.g. 'u1'
  name: { type: String, required: true },
  email: { type: String, required: true }
});

module.exports = mongoose.model('User', UserSchema);
