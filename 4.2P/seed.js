// Puts sample found items into the database.
// Run once with: npm run seed
const mongoose = require('mongoose');
const Item = require('./models/item');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lostAndFoundDB';

const sampleItems = [
  {
    name: 'Black earbud',
    category: 'Electronics',
    description: 'Single wireless earbud in a black case.',
    foundLocation: 'Burwood Library, level 2',
    dateFound: new Date('2026-11-24'),
    collectionDesk: 'Library service desk',
    image: 'images/earbud.jpg'
  },
  {
    name: 'Blue water bottle',
    category: 'Bottles',
    description: 'Metal bottle with a Deakin sticker.',
    foundLocation: 'Building T, lecture theatre T1',
    dateFound: new Date('2026-11-26'),
    collectionDesk: 'Building T reception'
  },
  {
    name: 'Grey backpack',
    category: 'Bags',
    description: 'Grey backpack with a laptop sleeve, no laptop inside.',
    foundLocation: 'Burwood Corner cafe',
    dateFound: new Date('2026-11-27'),
    collectionDesk: 'Student Central'
  },
  {
    name: 'Set of keys',
    category: 'Cards and keys',
    description: 'Three keys on a red lanyard.',
    foundLocation: 'Car park 4',
    dateFound: new Date('2026-11-28'),
    collectionDesk: 'Security office'
  },
  {
    name: 'Black umbrella',
    category: 'Other',
    description: 'Folding umbrella, already collected by its owner.',
    foundLocation: 'Building HD, ground floor',
    dateFound: new Date('2026-11-20'),
    collectionDesk: 'Student Central',
    status: 'Collected'
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Item.deleteMany({}); // start from a clean collection each time
  const saved = await Item.insertMany(sampleItems);
  console.log(`Saved ${saved.length} items to the database.`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
