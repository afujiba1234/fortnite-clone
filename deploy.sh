#!/bin/bash

echo "🚀 Deploying Fortnite Clone..."
echo ""

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "📦 Step 1: Deploying Server to Railway..."
cd server
railway login
railway up
echo "✅ Server deployed!"
echo ""

echo "📦 Step 2: Deploying Client to Vercel..."
cd ..

# Prompt for Railway URL
echo "Enter your Railway server URL (e.g., https://your-app.railway.app):"
read RAILWAY_URL

# Create .env file
echo "VITE_SERVER_URL=$RAILWAY_URL" > .env

# Deploy to Vercel
vercel --prod

echo ""
echo "🎉 Deployment complete!"
echo ""
echo "Your game is now live!"
echo "Share the Vercel URL with your friends to play together!"
