const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Try local MongoDB first, then fallback to MongoDB Atlas
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/perfume_pos_system';
    
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(mongoURI, options);
    console.log('✅ Connected to MongoDB');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    
    // If local MongoDB fails, try to start with mock data
    if (error.message.includes('Authentication failed') || error.message.includes('ECONNREFUSED')) {
      console.log('🔄 Starting server with mock data mode...');
      return false;
    }
    
    throw error;
  }
};

module.exports = connectDB;
