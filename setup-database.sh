#!/bin/bash

echo "🚀 Setting up MERN Expense Tracker Database..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   macOS: brew services start mongodb/brew/mongodb-community"
    echo "   Ubuntu: sudo systemctl start mongod"
    echo "   Windows: Start MongoDB service from Services"
    echo ""
    echo "Or install MongoDB if you haven't:"
    echo "   macOS: brew install mongodb/brew/mongodb-community"
    echo "   Ubuntu: sudo apt-get install mongodb"
    echo "   Windows: Download from https://www.mongodb.com/try/download/community"
    exit 1
fi

echo "✅ MongoDB is running"

# Install dependencies if not already installed
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Initialize database
echo "🗄️  Initializing database..."
cd backend && npm run init-db && cd ..

echo ""
echo "🎉 Database setup completed!"
echo ""
echo "📋 Next steps:"
echo "   1. Start the development servers: npm run dev"
echo "   2. Open http://localhost:3000 in your browser"
echo "   3. Start adding transactions!"
echo ""
echo "🔧 Available commands:"
echo "   npm run dev          - Start both frontend and backend"
echo "   npm run init-db      - Initialize database with sample data"
echo "   npm run reset-db     - Reset database (clear all data)"
echo ""
