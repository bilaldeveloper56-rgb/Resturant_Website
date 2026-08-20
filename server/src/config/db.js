const mongoose = require('mongoose');

const dbState = {
  isDemoMode: true,
  isConnected: false
};

const connectDB = async () => {
  const mode = process.env.DATABASE_MODE || 'demo';
  
  if (mode.toLowerCase() === 'demo') {
    console.log('🚀 DATABASE_MODE=demo: Using high-performance In-Memory database store.');
    dbState.isDemoMode = true;
    dbState.isConnected = true;
    return;
  }

  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nisar_charsi_restaurant';
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    dbState.isDemoMode = false;
    dbState.isConnected = true;
  } catch (error) {
    console.warn(`⚠️ MongoDB connection unavailable (${error.message}). Gracefully falling back to Demo In-Memory Store.`);
    dbState.isDemoMode = true;
    dbState.isConnected = true;
  }
};

module.exports = { connectDB, dbState };
