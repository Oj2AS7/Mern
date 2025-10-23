const mongoose = require('mongoose');

// MongoDB Atlas connection configuration
const atlasConfig = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  bufferMaxEntries: 0, // Disable mongoose buffering
  bufferCommands: false, // Disable mongoose buffering
};

// Local MongoDB configuration
const localConfig = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    const isAtlas = process.env.MONGODB_ATLAS === 'true' || mongoUri.includes('mongodb+srv://');
    
    // Choose configuration based on connection type
    const config = isAtlas ? atlasConfig : localConfig;
    
    const conn = await mongoose.connect(mongoUri, config);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🌐 Connection Type: ${isAtlas ? 'MongoDB Atlas (Cloud)' : 'Local MongoDB'}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️  MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('🔌 MongoDB connection closed through app termination');
      process.exit(0);
    });

    return conn;
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);
    
    // Provide helpful error messages for common Atlas issues
    if (error.message.includes('authentication failed')) {
      console.error('💡 Tip: Check your MongoDB Atlas username and password');
    } else if (error.message.includes('network')) {
      console.error('💡 Tip: Check your internet connection and MongoDB Atlas cluster status');
    } else if (error.message.includes('timeout')) {
      console.error('💡 Tip: Check your MongoDB Atlas IP whitelist settings');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;
