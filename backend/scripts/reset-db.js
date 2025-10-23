const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Transaction = require('../models/Transaction');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

const resetDatabase = async () => {
  try {
    await connectDB();
    
    console.log('🗑️  Resetting database...');
    
    // Clear all collections
    await User.deleteMany({});
    await Transaction.deleteMany({});
    
    console.log('✅ All collections cleared');
    
    // Recreate indexes
    console.log('📊 Recreating indexes...');
    
    // User indexes
    await User.collection.createIndex({ email: 1 }, { unique: true });
    console.log('✅ User email index recreated');
    
    // Transaction indexes
    await Transaction.collection.createIndex({ createdAt: -1 });
    await Transaction.collection.createIndex({ type: 1 });
    await Transaction.collection.createIndex({ category: 1 });
    console.log('✅ Transaction indexes recreated');
    
    console.log('🎉 Database reset completed successfully!');
    
  } catch (error) {
    console.error('❌ Error resetting database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run reset if this script is executed directly
if (require.main === module) {
  resetDatabase();
}

module.exports = { resetDatabase };
