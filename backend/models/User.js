const mongoose = require('mongoose');

// Generate 4 letter short id
const generateShortId = () => Math.random().toString(36).substring(2, 6);

const UserSchema = new mongoose.Schema({
  _id: { type: String, default: generateShortId }, 
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  createdat: {
    type: String,
    default: () => new Date().toISOString().slice(0, 10)
  }
}, { versionKey: false });

module.exports = mongoose.model('User', UserSchema);
