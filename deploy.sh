#!/bin/bash

echo "🚀 Deploying MERN Expense Tracker..."

# Check if user is logged into Heroku
if ! heroku auth:whoami &> /dev/null; then
    echo "❌ Please login to Heroku first:"
    echo "   heroku login"
    exit 1
fi

# Check if user is logged into Vercel
if ! npx vercel whoami &> /dev/null; then
    echo "❌ Please login to Vercel first:"
    echo "   npx vercel login"
    exit 1
fi

echo "📡 Deploying backend to Heroku..."

# Deploy backend
cd backend
if [ ! -d ".git" ]; then
    git init
    git add .
    git commit -m "Initial commit"
fi

# Check if Heroku app exists
if ! heroku apps:info mern-expense-tracker-api &> /dev/null; then
    echo "Creating Heroku app..."
    heroku create mern-expense-tracker-api
fi

git add .
git commit -m "Deploy backend $(date)"
git push heroku main

echo "✅ Backend deployed to: https://mern-expense-tracker-api.herokuapp.com"

echo "🎨 Deploying frontend to Vercel..."

# Deploy frontend
cd ../frontend
npx vercel --prod --yes

echo "✅ Frontend deployed to Vercel!"

echo ""
echo "🎉 Deployment complete!"
echo "   Backend:  https://mern-expense-tracker-api.herokuapp.com"
echo "   Frontend: Check Vercel dashboard for URL"
echo ""
echo "⚠️  Don't forget to:"
echo "   1. Set up MongoDB Atlas"
echo "   2. Configure environment variables"
echo "   3. Test the deployed application"
