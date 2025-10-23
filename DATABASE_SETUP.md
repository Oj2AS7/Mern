# 🗄️ Database Setup Guide

This guide will help you set up MongoDB for your MERN Expense Tracker application.

## 📋 Prerequisites

### Option 1: Local MongoDB Installation

#### macOS
```bash
# Install MongoDB using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community
```

#### Ubuntu/Debian
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Windows
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. Start MongoDB service from Windows Services

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free account
3. Create a new cluster (choose M0 free tier)
4. Get your connection string
5. Update `MONGO_URI` in `backend/.env`

## 🚀 Quick Setup

### Automated Setup (Recommended)
```bash
# Run the setup script
./setup-database.sh
```

### Manual Setup

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Start MongoDB** (if using local installation)
   ```bash
   # macOS
   brew services start mongodb/brew/mongodb-community
   
   # Ubuntu
   sudo systemctl start mongod
   ```

3. **Initialize Database**
   ```bash
   cd backend
   npm run init-db
   ```

4. **Start Development Servers**
   ```bash
   npm run dev
   ```

## 🔧 Database Configuration

### Environment Variables

The application uses the following environment variables:

**Backend (`backend/.env`):**
```env
MONGO_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-2024
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Frontend (`frontend/.env`):**
```env
REACT_APP_API_URL=http://localhost:5000/api/v1
REACT_APP_ENV=development
```

### Database Structure

The application creates the following collections:

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

#### Transactions Collection
```javascript
{
  _id: ObjectId,
  text: String,
  amount: Number,
  type: String (enum: ['income', 'expense']),
  category: String,
  createdAt: Date
}
```

## 📊 Available Commands

```bash
# Database Management
npm run init-db      # Initialize database with sample data
npm run reset-db     # Reset database (clear all data)

# Development
npm run dev          # Start both frontend and backend
npm run build        # Build frontend for production

# Individual Services
cd backend && npm run dev     # Start only backend
cd frontend && npm start      # Start only frontend
```

## 🔍 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
# Check if MongoDB is running
pgrep mongod

# Start MongoDB
brew services start mongodb/brew/mongodb-community  # macOS
sudo systemctl start mongod                         # Ubuntu
```

#### 2. Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:** Kill the process using port 5000
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
kill -9 $(lsof -ti:5000)
```

#### 3. Environment Variables Not Loaded
**Solution:** Make sure `.env` files exist and are in the correct location
```bash
# Check if .env files exist
ls -la backend/.env
ls -la frontend/.env
```

#### 4. CORS Error
**Solution:** Check CORS configuration in `backend/server.js` and ensure frontend URL is correct

### Database Connection Test

Test your database connection:
```bash
cd backend
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Database connected successfully'))
  .catch(err => console.error('❌ Database connection failed:', err));
"
```

## 📈 Performance Tips

1. **Indexes**: The application automatically creates indexes for better performance
2. **Connection Pooling**: Mongoose handles connection pooling automatically
3. **Memory Usage**: Monitor MongoDB memory usage with `db.stats()`

## 🔒 Security Notes

1. **Change JWT Secret**: Update `JWT_SECRET` in production
2. **Database Access**: Use authentication in production
3. **Network Security**: Restrict MongoDB access in production
4. **Environment Variables**: Never commit `.env` files to version control

## 📚 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Atlas](https://cloud.mongodb.com)
- [MongoDB Compass](https://www.mongodb.com/products/compass) (GUI tool)

---

**Need help?** Check the troubleshooting section or create an issue in the repository.
