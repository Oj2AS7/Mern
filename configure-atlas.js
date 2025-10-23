#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function configureAtlas() {
  console.log('🌐 MongoDB Atlas Configuration Helper');
  console.log('=====================================\n');

  try {
    // Get MongoDB Atlas credentials
    const username = await question('Enter your MongoDB Atlas username: ');
    const password = await question('Enter your MongoDB Atlas password: ');
    const clusterUrl = await question('Enter your MongoDB Atlas cluster URL (e.g., cluster0.abc123.mongodb.net): ');
    const databaseName = await question('Enter database name (default: expense-tracker): ') || 'expense-tracker';

    // Construct MongoDB Atlas connection string
    const mongoUri = `mongodb+srv://${username}:${password}@${clusterUrl}/${databaseName}?retryWrites=true&w=majority`;

    // Update backend .env file
    const backendEnvPath = path.join(__dirname, 'backend', '.env');
    let backendEnvContent = `# MongoDB Atlas Configuration
MONGO_URI=${mongoUri}

# JWT Secret Key (change this to a secure random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-2024

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# MongoDB Atlas specific settings
MONGODB_ATLAS=true
`;

    fs.writeFileSync(backendEnvPath, backendEnvContent);
    console.log('✅ Backend .env file updated with MongoDB Atlas configuration');

    // Update frontend .env file
    const frontendEnvPath = path.join(__dirname, 'frontend', '.env');
    const frontendEnvContent = `# API Configuration
REACT_APP_API_URL=http://localhost:5000/api/v1

# Development Configuration
REACT_APP_ENV=development
`;

    fs.writeFileSync(frontendEnvPath, frontendEnvContent);
    console.log('✅ Frontend .env file updated');

    console.log('\n🎉 MongoDB Atlas configuration completed!');
    console.log('\n📋 Next steps:');
    console.log('1. Make sure your MongoDB Atlas cluster is running');
    console.log('2. Ensure your IP address is whitelisted in MongoDB Atlas');
    console.log('3. Run: npm run install-all');
    console.log('4. Run: cd backend && npm run init-db');
    console.log('5. Run: npm run dev');
    console.log('\n🔗 Your MongoDB Atlas connection string:');
    console.log(`   ${mongoUri.replace(password, '***')}`);

  } catch (error) {
    console.error('❌ Error configuring MongoDB Atlas:', error.message);
  } finally {
    rl.close();
  }
}

// Run configuration if this script is executed directly
if (require.main === module) {
  configureAtlas();
}

module.exports = { configureAtlas };
