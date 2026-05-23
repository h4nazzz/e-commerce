const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/product');

dotenv.config();

const sampleProducts = [
  // Electronics
  {
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Immersive sound experience with industry-leading active noise canceling, 30-hour battery life, and ultra-comfortable memory foam earcups.',
    price: 299,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stock: 25
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track your workouts, heart rate, sleep quality, and daily steps. Swim-proof design with a vibrant AMOLED display and up to 7 days of battery life.',
    price: 199,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stock: 40
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'Tactile mechanical blue switches, fully customizable RGB backlighting, and a premium brushed aluminum top frame for intense gaming sessions.',
    price: 129,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stock: 15
  },

  // Clothing
  {
    name: 'Premium Cotton Hooded Sweatshirt',
    description: 'An exceptionally soft and heavyweight cotton blend hoodie. Features a double-lined hood, kangaroo pocket, and double-needle stitching throughout.',
    price: 59,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=60',
    category: 'Clothing',
    stock: 50
  },
  {
    name: 'Classic Leather Jacket',
    description: 'Timeless outerwear crafted from 100% genuine full-grain leather. Finished with asymmetrical zippered pockets, snap collars, and premium metal hardware.',
    price: 249,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=60',
    category: 'Clothing',
    stock: 12
  },
  {
    name: 'Activewear Training Shoes',
    description: 'Engineered mesh upper for maximum breathability. Supportive foam midsole cushions your steps during heavy runs or high-intensity workouts.',
    price: 89,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=60',
    category: 'Clothing',
    stock: 30
  },

  // Books
  {
    name: 'The Art of Clean Code',
    description: 'Learn how to write elegant, maintainable, and readable code. Essential guide packed with principles, patterns, and practical case studies for all software engineers.',
    price: 29,
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&auto=format&fit=crop&q=60',
    category: 'Books',
    stock: 100
  },
  {
    name: 'Journey into the Wild',
    description: 'An epic tale of survival, self-discovery, and deep exploration through North America\'s most dangerous and untamed wilderness environments.',
    price: 18,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop&q=60',
    category: 'Books',
    stock: 45
  },

  // Home
  {
    name: 'Minimalist Ceramic Coffee Mug',
    description: 'Handcrafted stoneware coffee mug with a sleek matte glaze. Designed with an ergonomic handle that feels wonderful to hold on chilly mornings.',
    price: 15,
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&auto=format&fit=crop&q=60',
    category: 'Home',
    stock: 60
  },
  {
    name: 'Aromatic Soy Wax Candle Set',
    description: 'Set of three hand-poured soy wax candles scented with natural essential oils of Lavender, Sandalwood, and Eucalyptus. Up to 40 hours burn time each.',
    price: 35,
    imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=60',
    category: 'Home',
    stock: 35
  }
];

const seedDB = async () => {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');

    // Clear existing products
    console.log('Clearing existing products...');
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    // Insert sample products
    console.log('Inserting new sample products...');
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${inserted.length} products!`);

    mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
