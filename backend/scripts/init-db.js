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

const initDatabase = async () => {
  try {
    await connectDB();
    
    // Create indexes for better performance
    console.log('📊 Creating database indexes...');
    
    // User indexes
    await User.collection.createIndex({ email: 1 }, { unique: true });
    console.log('✅ User email index created');
    
    // Transaction indexes
    await Transaction.collection.createIndex({ createdAt: -1 });
    await Transaction.collection.createIndex({ type: 1 });
    await Transaction.collection.createIndex({ category: 1 });
    console.log('✅ Transaction indexes created');
    
    // Sample data (optional - for testing)
    const sampleTransactions = [
      {
        text: 'Salary',
        amount: 5000,
        type: 'income',
        category: 'Other',
        createdAt: new Date()
      },
      {
        text: 'Grocery Shopping',
        amount: -150,
        type: 'expense',
        category: 'Food & Dining',
        createdAt: new Date()
      },
      {
        text: 'Gas Bill',
        amount: -80,
        type: 'expense',
        category: 'Bills & Utilities',
        createdAt: new Date()
      }
    ];
    
    // Check if transactions already exist
    const existingTransactions = await Transaction.countDocuments();
    if (existingTransactions === 0) {
      console.log('📝 Adding sample transactions...');
      await Transaction.insertMany(sampleTransactions);
      console.log('✅ Sample transactions added');
    } else {
      console.log('ℹ️  Database already contains transactions');
    }
    
    console.log('🎉 Database initialization completed successfully!');
    console.log('📊 Database Statistics:');
    console.log(`   - Users: ${await User.countDocuments()}`);
    console.log(`   - Transactions: ${await Transaction.countDocuments()}`);
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run initialization if this script is executed directly
if (require.main === module) {
  initDatabase();
}

module.exports = { initDatabase, connectDB };
