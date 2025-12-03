# Fortnite Clone - Deployment Guide

## 🚀 Deploy Your Game Online (Step-by-Step)

Follow these steps to make your game accessible to anyone on the internet!

---

## Part 1: Deploy the Server (Railway)

### 1. Create Railway Account
1. Go to https://railway.app
2. Click "Login" → Sign up with GitHub
3. Authorize Railway to access your GitHub

### 2. Deploy Server
1. Click "New Project"
2. Select "Deploy from GitHub repo" OR "Empty Project"
3. If using GitHub:
   - Connect your repository
   - Select the `server` folder as root directory
4. If using Empty Project:
   - Click "Deploy"
   - Railway will auto-detect Node.js
   - Upload your `server` folder

### 3. Get Your Server URL
1. Go to your project → Settings
2. Click "Generate Domain"
3. Copy the URL (e.g., `https://fortnite-server-production.up.railway.app`)
4. **Save this URL** - you'll need it!

---

## Part 2: Deploy the Game (Vercel)

### 1. Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up" → Sign up with GitHub
3. Authorize Vercel

### 2. Update Environment Variable
Create a `.env` file in your project root:
```bash
echo "VITE_SERVER_URL=https://YOUR-RAILWAY-URL.railway.app" > .env
```
Replace `YOUR-RAILWAY-URL` with your actual Railway URL!

### 3. Deploy to Vercel

**Option A: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? fortnite-clone
# - Directory? ./
# - Override settings? No
```

**Option B: Using Vercel Dashboard**
1. Go to https://vercel.com/new
2. Import your Git repository
3. Add environment variable:
   - Key: `VITE_SERVER_URL`
   - Value: Your Railway server URL
4. Click "Deploy"

### 4. Get Your Game URL
Vercel will give you a URL like:
```
https://fortnite-clone.vercel.app
```

**🎉 Done! Share this URL with friends!**

---

## Alternative: One-Command Deploy

If you have both Railway and Vercel CLI installed:

```bash
# Deploy server to Railway
cd server
railway up

# Deploy client to Vercel
cd ..
vercel --prod
```

---

## Testing Your Deployment

1. Open your Vercel URL in a browser
2. Open it in another browser/device
3. Both players should see each other!

---

## Troubleshooting

### "Can't connect to server"
- Check that your Railway server is running
- Verify the `VITE_SERVER_URL` in Vercel environment variables
- Make sure Railway domain is generated

### "Game loads but no multiplayer"
- Check browser console for connection errors
- Verify CORS is set to `"*"` in server/index.js
- Check Railway logs for errors

### "Vercel build fails"
- Make sure `.env` has the correct server URL
- Try: `npm run build` locally first
- Check Vercel build logs

---

## Free Tier Limits

**Railway Free Tier:**
- $5 credit/month
- ~500 hours of server time
- Good for 10-50 concurrent players

**Vercel Free Tier:**
- 100 GB bandwidth/month
- Unlimited deployments
- Perfect for this game

---

## Updating Your Game

**Update Server:**
```bash
cd server
railway up
```

**Update Client:**
```bash
vercel --prod
```

---

## Custom Domain (Optional)

### For Vercel (Game):
1. Go to Project Settings → Domains
2. Add your domain (e.g., `mygame.com`)
3. Update DNS records as instructed

### For Railway (Server):
1. Go to Project Settings → Domains
2. Add custom domain
3. Update DNS records

---

## Need Help?

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Socket.IO Docs: https://socket.io/docs

**Your game is now live! 🎮**
