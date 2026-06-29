const mongoose = require('mongoose');

beforeAll(async () => {
  // Ensure we connect to the test database
  process.env.MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wolt_test';
  
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI);
  }
});

beforeEach(async () => {
  // Clear database collections
  if (mongoose.connection.readyState !== 0) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});
