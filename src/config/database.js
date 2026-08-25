const mongoose = require('mongoose');

async function connectDb() {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined');
    }
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected 🚀');
  } catch (err) {
    console.log('Connection error: ', err);
    process.exit(1);
  }
}

module.exports = connectDb;
