# 🚀 Deployment Guide - MERN Expense Tracker

This guide will help you deploy the MERN Expense Tracker application to production.

## 📋 Prerequisites

- [Heroku Account](https://heroku.com) (for backend)
- [Vercel Account](https://vercel.com) (for frontend)
- [MongoDB Atlas Account](https://cloud.mongodb.com) (for database)
- [Git](https://git-scm.com) installed
- [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli) installed
- [Vercel CLI](https://vercel.com/cli) installed

## 🗄️ Step 1: Set up MongoDB Atlas

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com)
   - Sign up for a free account
   - Create a new cluster (choose free tier M0)

2. **Configure Database Access**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Create a username and password
   - Set privileges to "Read and write to any database"

3. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Choose "Allow access from anywhere" (0.0.0.0/0)

4. **Get Connection String**
   - Go to "Clusters" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

## 🔧 Step 2: Deploy Backend to Heroku

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   cd backend
   heroku create mern-expense-tracker-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set MONGO_URI="your_mongodb_atlas_connection_string"
   heroku config:set JWT_SECRET="your_super_secret_jwt_key"
   heroku config:set NODE_ENV="production"
   ```

4. **Deploy to Heroku**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

5. **Verify Deployment**
   - Visit: `https://mern-expense-tracker-api.herokuapp.com`
   - You should see the API response

## 🎨 Step 3: Deploy Frontend to Vercel

1. **Login to Vercel**
   ```bash
   npx vercel login
   ```

2. **Deploy to Vercel**
   ```bash
   cd frontend
   npx vercel --prod
   ```

3. **Set Environment Variables in Vercel Dashboard**
   - Go to your project dashboard on Vercel
   - Go to Settings > Environment Variables
   - Add: `REACT_APP_API_URL` = `https://mern-expense-tracker-api.herokuapp.com/api/v1`

4. **Redeploy with Environment Variables**
   ```bash
   npx vercel --prod
   ```

## 🔗 Step 4: Update Frontend API URL

Update the frontend to use the production API:

1. **Update vercel.json** (already done)
2. **Update .env.production** (already done)
3. **Redeploy frontend**
   ```bash
   npx vercel --prod
   ```

## ✅ Step 5: Test Deployment

1. **Test Backend API**
   - Visit: `https://mern-expense-tracker-api.herokuapp.com`
   - Test endpoints: `https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions`

2. **Test Frontend**
   - Visit your Vercel URL
   - Try adding transactions
   - Check if data persists (MongoDB connection)

## 🚨 Troubleshooting

### Backend Issues
- Check Heroku logs: `heroku logs --tail`
- Verify environment variables: `heroku config`
- Ensure MongoDB Atlas allows connections from Heroku

### Frontend Issues
- Check Vercel deployment logs
- Verify environment variables in Vercel dashboard
- Ensure API URL is correct

### Database Issues
- Check MongoDB Atlas connection string
- Verify database user permissions
- Check network access settings

## 📱 Live Demo Links

After successful deployment, your application will be available at:

- **Frontend**: `https://your-app-name.vercel.app`
- **Backend API**: `https://mern-expense-tracker-api.herokuapp.com`
- **API Documentation**: `https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions`

## 🔄 Continuous Deployment

Both Heroku and Vercel support automatic deployments:

- **Heroku**: Deploys automatically when you push to the main branch
- **Vercel**: Deploys automatically when you push to the main branch

## 💰 Cost Breakdown

- **MongoDB Atlas**: Free (M0 cluster)
- **Heroku**: Free (with limitations)
- **Vercel**: Free (with limitations)

Total cost: **$0/month** for basic usage!

## 🎯 Next Steps

1. Set up custom domains (optional)
2. Configure monitoring and logging
3. Set up automated backups
4. Implement CI/CD pipelines
5. Add performance monitoring

---

**Need help?** Check the troubleshooting section or create an issue in the repository.
