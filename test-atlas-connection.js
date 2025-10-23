#!/usr/bin/env node

const mongoose = require('mongoose');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, 'backend', '.env') });

async function testAtlasConnection() {
  console.log('🧪 Testing MongoDB Atlas Connection...');
  console.log('=====================================\n');

  try {
    // Check if MONGO_URI is set
    if (!process.env.MONGO_URI) {
      console.error('❌ MONGO_URI not found in environment variables');
      console.log('💡 Run: npm run configure-atlas');
      process.exit(1);
    }

    console.log('📡 Connection String:', process.env.MONGO_URI.replace(/\/\/.*@/, '//***:***@'));
    console.log('🌐 Connection Type:', process.env.MONGO_URI.includes('mongodb+srv://') ? 'MongoDB Atlas' : 'Local MongoDB');
    console.log('');

    // Test connection
    console.log('🔄 Attempting to connect...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ Successfully connected to MongoDB Atlas!');
    console.log(`📊 Host: ${conn.connection.host}`);
    console.log(`🗄️  Database: ${conn.connection.name}`);
    console.log(`🔗 Ready State: ${conn.connection.readyState}`);

    // Test database operations
    console.log('\n🧪 Testing database operations...');
    
    // Test creating a simple document
    const testCollection = conn.connection.db.collection('connection_test');
    const testDoc = { 
      test: true, 
      timestamp: new Date(),
      message: 'MongoDB Atlas connection test successful'
    };
    
    await testCollection.insertOne(testDoc);
    console.log('✅ Document insertion test passed');
    
    // Clean up test document
    await testCollection.deleteOne({ test: true });
    console.log('✅ Document cleanup completed');

    console.log('\n🎉 MongoDB Atlas integration test completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Run: npm run install-all');
    console.log('2. Run: cd backend && npm run init-db');
    console.log('3. Run: npm run dev');

  } catch (error) {
    console.error('❌ MongoDB Atlas connection failed:', error.message);
    
    // Provide specific error guidance
    if (error.message.includes('authentication failed')) {
      console.log('\n💡 Authentication Error Solutions:');
      console.log('   - Check your username and password');
      console.log('   - Ensure user has database read/write permissions');
      console.log('   - Verify password doesn\'t contain special characters');
    } else if (error.message.includes('timeout')) {
      console.log('\n💡 Timeout Error Solutions:');
      console.log('   - Check your internet connection');
      console.log('   - Verify IP address is whitelisted in MongoDB Atlas');
      console.log('   - Check if MongoDB Atlas cluster is running');
    } else if (error.message.includes('ENOTFOUND')) {
      console.log('\n💡 DNS Error Solutions:');
      console.log('   - Check cluster URL format');
      console.log('   - Ensure cluster is not paused');
      console.log('   - Verify cluster name is correct');
    } else {
      console.log('\n💡 General Solutions:');
      console.log('   - Run: npm run configure-atlas');
      console.log('   - Check MongoDB Atlas cluster status');
      console.log('   - Verify network access settings');
    }
    
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed');
  }
}

// Run test if this script is executed directly
if (require.main === module) {
  testAtlasConnection();
}

module.exports = { testAtlasConnection };
