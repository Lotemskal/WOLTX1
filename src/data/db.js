const mongoose = require('mongoose');
const User = require('../models/userModel');
const Restaurant = require('../models/restaurantModel');
const Product = require('../models/productModel');
const memoryStore = require('./memoryStore');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wolt';

const seedDB = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const seededUsers = memoryStore.users.map(u => ({
        _id: u.id,
        username: u.username,
        password: u.password,
        fullName: u.fullName,
        phone: u.phone,
        address: u.address,
        image: u.image || '',
        imagePosition: u.imagePosition || { x: 50, y: 50 },
        createdAt: u.createdAt || new Date()
      }));
      await User.insertMany(seededUsers);
      console.log('Seeded users in MongoDB.');
    }

    const restaurantCount = await Restaurant.countDocuments();
    if (restaurantCount === 0) {
      const seededRestaurants = memoryStore.restaurants.map(r => ({
        _id: r.id,
        name: r.name,
        address: r.address,
        phone: r.phone,
        description: r.description || '',
        createdAt: r.createdAt || new Date()
      }));
      await Restaurant.insertMany(seededRestaurants);
      console.log('Seeded restaurants in MongoDB.');
    }

    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      const seededProducts = memoryStore.products.map(p => ({
        _id: p.id,
        restaurantId: p.restaurantId,
        name: p.name,
        description: p.description || '',
        priceCents: p.priceCents,
        isAvailable: p.isAvailable ?? true,
        createdAt: p.createdAt || new Date(),
        updatedAt: p.updatedAt || new Date()
      }));
      await Product.insertMany(seededProducts);
      console.log('Seeded products in MongoDB.');
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Successfully connected to MongoDB at ${MONGO_URI}`);
    await seedDB();
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
  }
};

module.exports = {
  connectDB,
  MONGO_URI
};

