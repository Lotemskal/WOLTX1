const mongoose = require('mongoose');
const { connectDB } = require('./db');

async function runSeed() {
  try {
    await connectDB();
    console.log('Demo seed process completed successfully.');
  } catch (error) {
    console.error('Demo seed process failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();