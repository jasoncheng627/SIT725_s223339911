const express = require('express');
const path = require('node:path');
const mongoose = require('mongoose');
const Item = require('./models/item');

const app = express();
const port = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lostAndFoundDB';

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// GET /api/items              -> all available items
// GET /api/items?category=Bags -> available items in one category
app.get('/api/items', async (request, response) => {
  try {
    const filter = { status: 'Available' };
    if (request.query.category) {
      filter.category = request.query.category;
    }
    const items = await Item.find(filter).sort({ dateFound: -1 });
    response.json({ statusCode: 200, data: items, message: 'Success' });
  } catch (error) {
    console.error(error);
    response.status(500).json({ statusCode: 500, message: 'Could not load items.' });
  }
});

// POST /api/items -> a student records an item they handed in
app.post('/api/items', async (request, response) => {
  try {
    const { name, category, description, foundLocation, dateFound, collectionDesk } = request.body;
    const item = await Item.create({ name, category, description, foundLocation, dateFound, collectionDesk });
    response.status(201).json({ statusCode: 201, data: item, message: 'Item saved' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return response.status(400).json({ statusCode: 400, message: 'Please fill in all required fields.' });
    }
    console.error(error);
    response.status(500).json({ statusCode: 500, message: 'Could not save the item.' });
  }
});

async function start() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
  app.listen(port, '127.0.0.1', () => {
    console.log(`Server running at http://127.0.0.1:${port}`);
  });
}

start().catch((error) => {
  console.error('Could not connect to MongoDB:', error.message);
  process.exit(1);
});
