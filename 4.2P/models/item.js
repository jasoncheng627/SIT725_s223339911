const mongoose = require('mongoose');

// One document in the "items" collection = one found item handed in on campus.
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Bags', 'Bottles', 'Cards and keys', 'Clothing', 'Other']
  },
  description: { type: String, trim: true, default: '' },
  foundLocation: { type: String, required: true, trim: true },
  dateFound: { type: Date, required: true },
  collectionDesk: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Available', 'Collected'], default: 'Available' },
  image: { type: String, default: null }
});

module.exports = mongoose.model('Item', itemSchema);
