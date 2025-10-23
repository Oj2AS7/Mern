# 🌐 MongoDB Atlas Integration Guide

This guide will help you integrate MongoDB Atlas with your MERN Expense Tracker application.

## 📋 Prerequisites

- MongoDB Atlas account (free tier available)
- Your MongoDB Atlas cluster URL
- Database username and password
- Your IP address whitelisted in MongoDB Atlas

## 🚀 Quick Setup

### Option 1: Automated Configuration (Recommended)

Run the configuration helper script:

```bash
node configure-atlas.js
```

This script will:
- Ask for your MongoDB Atlas credentials
- Update the `.env` files automatically
- Provide connection string format
- Give you next steps

### Option 2: Manual Configuration

1. **Update Backend Environment** (`backend/.env`):
```env
# MongoDB Atlas Configuration
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority

# Example:
# MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/expense-tracker?retryWrites=true&w=majority

# JWT Secret Key
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-2024

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# MongoDB Atlas specific settings
MONGODB_ATLAS=true
```

2. **Update Frontend Environment** (`frontend/.env`):
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api/v1

# Development Configuration
REACT_APP_ENV=development
```

## 🔧 MongoDB Atlas Configuration

### 1. Get Your Connection String

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Go to your cluster
3. Click "Connect"
4. Choose "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Replace `<dbname>` with `expense-tracker` (or your preferred database name)

### 2. IP Whitelist Setup

1. In MongoDB Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Choose "Allow access from anywhere" (0.0.0.0/0) for development
4. For production, add specific IP addresses

### 3. Database User Setup

1. Go to "Database Access"
2. Click "Add New Database User"
3. Create a username and password
4. Set privileges to "Read and write to any database"

## 🧪 Testing Your Connection

### Test Database Connection

```bash
cd backend
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Atlas connected successfully'))
  .catch(err => console.error('❌ Connection failed:', err));
"
```

### Initialize Database with Sample Data

```bash
cd backend
npm run init-db
```

### Start the Application

```bash
# Install dependencies
npm run install-all

# Start development servers
npm run dev
```

## 🔍 Troubleshooting

### Common Issues

#### 1. Authentication Failed
```
Error: authentication failed
```
**Solutions:**
- Check username and password
- Ensure user has proper database permissions
- Verify password doesn't contain special characters (use URL encoding if needed)

#### 2. Network Timeout
```
Error: connection timeout
```
**Solutions:**
- Check your internet connection
- Verify IP address is whitelisted in MongoDB Atlas
- Check if MongoDB Atlas cluster is running

#### 3. DNS Resolution Error
```
Error: getaddrinfo ENOTFOUND
```
**Solutions:**
- Check cluster URL format
- Ensure cluster is not paused
- Verify cluster name is correct

#### 4. SSL/TLS Error
```
Error: SSL handshake failed
```
**Solutions:**
- Update Node.js to latest version
- Check MongoDB Atlas SSL settings
- Verify connection string includes SSL parameters

### Connection String Format

**Correct Format:**
```
mongodb+srv://username:password@cluster0.abc123.mongodb.net/database-name?retryWrites=true&w=majority
```

**Common Mistakes:**
- Missing `mongodb+srv://` prefix
- Incorrect cluster URL
- Missing database name
- Special characters in password not URL encoded

## 📊 Database Structure

Your application will create these collections in MongoDB Atlas:

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Transactions Collection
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

## 🔒 Security Best Practices

### 1. Environment Variables
- Never commit `.env` files to version control
- Use strong, unique passwords
- Rotate JWT secrets regularly

### 2. MongoDB Atlas Security
- Use strong database user passwords
- Restrict IP access in production
- Enable MongoDB Atlas monitoring
- Use MongoDB Atlas encryption at rest

### 3. Network Security
- Use HTTPS in production
- Implement proper CORS policies
- Add rate limiting
- Use MongoDB Atlas VPC peering for production

## 🚀 Production Deployment

### Environment Variables for Production

**Backend (.env.production):**
```env
MONGO_URI=mongodb+srv://username:password@cluster0.abc123.mongodb.net/expense-tracker?retryWrites=true&w=majority
JWT_SECRET=your-super-secure-production-jwt-secret
NODE_ENV=production
PORT=5000
CORS_ORIGIN=https://your-frontend-domain.com
MONGODB_ATLAS=true
```

**Frontend (.env.production):**
```env
REACT_APP_API_URL=https://your-backend-domain.com/api/v1
REACT_APP_ENV=production
```

## 📈 Performance Optimization

### MongoDB Atlas Settings
- Choose appropriate cluster tier
- Enable auto-scaling
- Use proper indexes (automatically created)
- Monitor performance metrics

### Connection Pooling
- The application uses connection pooling
- Max 10 concurrent connections
- Automatic reconnection on failure

## 🔄 Backup and Recovery

### MongoDB Atlas Backups
- Automatic backups enabled by default
- Point-in-time recovery available
- Cross-region backup replication

### Application Data
- Regular database exports
- Transaction data backup
- User data protection

## 📞 Support

### MongoDB Atlas Support
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Community Forum](https://community.mongodb.com/)
- [MongoDB Atlas Status Page](https://status.cloud.mongodb.com/)

### Application Support
- Check application logs
- Verify environment variables
- Test database connectivity
- Monitor MongoDB Atlas metrics

---

**Need help?** Check the troubleshooting section or run the configuration helper script.
