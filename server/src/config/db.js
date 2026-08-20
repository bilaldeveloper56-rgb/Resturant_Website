const mongoose = require('mongoose');

const dbState = {
  isDemoMode: true,
  isConnected: false
};

const seedMongoDataIfEmpty = async () => {
  try {
    const MenuItem = require('../models/MenuItem');
    const MenuCategory = require('../models/MenuCategory');
    const RestaurantSettings = require('../models/RestaurantSettings');
    const GalleryItem = require('../models/GalleryItem');
    const Admin = require('../models/Admin');
    const {
      initialSettings,
      initialCategories,
      initialMenuItems,
      initialGallery,
      initialAdmin
    } = require('../data/initialDemoData');

    const count = await MenuItem.countDocuments();
    if (count === 0) {
      console.log('🌱 MongoDB is empty. Seeding initial restaurant demo data...');
      
      // 1. Settings
      await RestaurantSettings.deleteMany({});
      await RestaurantSettings.create(initialSettings);

      // 2. Categories
      await MenuCategory.deleteMany({});
      await MenuCategory.insertMany(initialCategories);

      // 3. Menu Items
      await MenuItem.deleteMany({});
      await MenuItem.insertMany(initialMenuItems);

      // 4. Gallery
      await GalleryItem.deleteMany({});
      await GalleryItem.insertMany(initialGallery);

      // 5. Admin
      await Admin.deleteMany({});
      await Admin.create(initialAdmin);

      console.log('✅ Initial demo data seeded successfully into MongoDB.');
    }
  } catch (err) {
    console.warn('⚠️ Auto-seeding notice:', err.message);
  }
};

const connectDB = async () => {
  const mode = (process.env.DATABASE_MODE || '').toLowerCase();
  const mongoUri = process.env.MONGODB_URI;

  // Explicit demo mode without Mongo URI
  if (mode === 'demo' && !mongoUri) {
    console.log('🚀 DATABASE_MODE=demo: Using In-Memory demo store.');
    dbState.isDemoMode = true;
    dbState.isConnected = true;
    return;
  }

  // Connect to MongoDB if DATABASE_MODE is mongodb or MONGODB_URI is provided
  if (mode === 'mongodb' || mongoUri) {
    try {
      const uriToUse = mongoUri || 'mongodb://localhost:27017/nisar_charsi_restaurant';
      const conn = await mongoose.connect(uriToUse, {
        serverSelectionTimeoutMS: 5000
      });
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      dbState.isDemoMode = false;
      dbState.isConnected = true;

      // Seed if fresh
      await seedMongoDataIfEmpty();
      return;
    } catch (error) {
      console.warn(`⚠️ MongoDB connection error (${error.message}). Gracefully using In-Memory Demo Store.`);
      dbState.isDemoMode = true;
      dbState.isConnected = true;
      return;
    }
  }

  // Default fallback
  console.log('ℹ️ Using default In-Memory Demo Store.');
  dbState.isDemoMode = true;
  dbState.isConnected = true;
};

module.exports = { connectDB, dbState };
