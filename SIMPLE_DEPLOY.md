# 🚀 SUPER SIMPLE DEPLOYMENT GUIDE

## The Absolute Easiest Way (5 Minutes)

### Step 1: Deploy Server (Render)

1. Go to https://render.com
2. Click **"Get Started"** → Sign up with GitHub
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub (or upload folder)
5. Settings:
   - **Name**: `fortnite-server`
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
6. Click **"Create Web Service"**

**Wait 2-3 minutes** for deployment to finish.

7. Copy your server URL (looks like: `https://fortnite-server.onrender.com`)

---

### Step 2: Deploy Game (Vercel)

1. Go to https://vercel.com
2. Click **"Sign Up"** → Sign up with GitHub  
3. Click **"Add New"** → **"Project"**
4. Import your project
5. **IMPORTANT**: Add environment variable:
   - Click "Environment Variables"
   - **Key**: `VITE_SERVER_URL`
   - **Value**: `https://fortnite-server.onrender.com` (your Render URL from Step 1)
6. Click **"Deploy"**

**Wait 1-2 minutes** for deployment.

7. You'll get a URL like: `https://fortnite-clone.vercel.app`

---

## 🎉 YOU'RE DONE!

Share `https://fortnite-clone.vercel.app` with your friends!

Anyone can visit that URL and play your game together!

---

## Troubleshooting

**"Can't connect to server"**
- Make sure you added the `VITE_SERVER_URL` environment variable in Vercel
- Check that your Render server is running (green status)

**"Vercel build failed"**
- Make sure the environment variable is set correctly
- Try redeploying

---

## Free Tier Info

- **Render**: Free tier, server may sleep after 15 min of inactivity
- **Vercel**: Free tier, unlimited bandwidth for hobby projects

Both are completely free for your game!
