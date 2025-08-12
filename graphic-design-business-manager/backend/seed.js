require('dotenv').config();
const connectDB = require('./config/db');
const Category = require('./models/Category');
const Sale = require('./models/Sale');

const run = async () => {
  await connectDB(process.env.MONGODB_URI);
  await Category.deleteMany({});
  await Sale.deleteMany({});
  const cats = await Category.create([
    { name: 'Graphic Design', description: 'Logo, branding, posters' },
    { name: 'Merchandise', description: 'T-shirts, prints' },
    { name: 'Video Editing', description: 'Shorts, promos' },
    { name: 'Photography', description: 'Shoots, edits' }
  ]);
  await Sale.create([
    { title: 'Logo for Chill Cafe', description: 'Branding pack', category: cats[0]._id, price: 200, clientName: 'Chill Cafe', date: new Date('2025-01-05'), status: 'completed'},
    { title: 'T-shirt batch', description: 'Merch T-shirts', category: cats[1]._id, price: 500, clientName: 'Streetwear Co', date: new Date('2025-02-11'), status: 'completed'},
    { title: 'Promo video', description: '30s promo', category: cats[2]._id, price: 350, clientName: 'Local Gym', date: new Date('2025-03-02'), status: 'pending'}
  ]);
  console.log('Seeded database');
  process.exit(0);
};

run();
