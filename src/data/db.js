const mongoose = require('mongoose');
const User = require('../models/userModel');
const Restaurant = require('../models/restaurantModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const memoryStore = require('./memoryStore')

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
        isAdmin: u.isAdmin || false,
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
    } else {
      await Promise.all(memoryStore.restaurants.map(r => Restaurant.updateOne(
        { _id: r.id },
        { $setOnInsert: { _id: r.id, name: r.name, address: r.address, phone: r.phone, description: r.description || '', createdAt: r.createdAt || new Date() } },
        { upsert: true }
      )));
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
    } else {
      await Promise.all(memoryStore.products.map(p => Product.updateOne(
        { _id: p.id },
        { $setOnInsert: { _id: p.id, restaurantId: p.restaurantId, name: p.name, description: p.description || '', priceCents: p.priceCents, isAvailable: p.isAvailable ?? true, createdAt: p.createdAt || new Date(), updatedAt: p.updatedAt || new Date() } },
        { upsert: true }
      )));
    }

    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      const seededOrders = memoryStore.orders.map(o => ({
        _id: o.id,
        userId: o.userId,
        restaurantId: o.restaurantId,
        products: o.products,
        isHidden: o.isHidden ?? false,
        createdAt: o.createdAt || new Date()
      }));
      await Order.insertMany(seededOrders);
      console.log('Seeded orders in MongoDB.');
    }
    } catch (error) {
    console.error('Error seeding database:', error.message);
    throw error;
  }
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || MONGO_URI;

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000
    });

    console.log(`Successfully connected to MongoDB at ${mongoUri}`);

    await seedDB();
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = {
  connectDB,
  seedDB,
  MONGO_URI
};

