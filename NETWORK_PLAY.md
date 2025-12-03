# Playing Over Network (Different Computers)

## Quick Setup

### 1. Find Your IP Address

**On Mac:**
```bash
ipconfig getifaddr en0
```

**On Windows:**
```bash
ipconfig
```
Look for IPv4 Address (e.g., `192.168.1.100`)

### 2. Start the Server

On the **host computer** (the one running the server):

```bash
cd server
node index.js
```

You'll see your IP address in the output.

### 3. Connect from Other Computers

On **other computers** on the same WiFi:

1. Create a `.env` file in the project root:
   ```
   VITE_SERVER_URL=http://192.168.1.100:3001
   ```
   (Replace `192.168.1.100` with the host's IP address)

2. Start the game:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in their browser

## Option 2: Internet Play (Advanced)

To play over the internet, you need to deploy the server to a cloud service:

### Free Options:
- **Railway** (easiest): https://railway.app
- **Render**: https://render.com
- **Fly.io**: https://fly.io

### Steps:
1. Create account on Railway/Render
2. Deploy the `server` folder
3. Get the deployed URL (e.g., `https://your-app.railway.app`)
4. Update `.env` with the deployed URL:
   ```
   VITE_SERVER_URL=https://your-app.railway.app
   ```

## Troubleshooting

### Can't connect from other computers?

1. **Check firewall**: Allow port 3001
   - Mac: System Preferences → Security & Privacy → Firewall
   - Windows: Windows Defender Firewall → Allow an app

2. **Same WiFi**: Make sure all computers are on the same network

3. **Test connection**: From another computer, try:
   ```bash
   ping 192.168.1.100
   ```

### Still not working?

- Restart the server
- Check if port 3001 is already in use
- Try a different port (change `3001` to `3002` in server/index.js)
