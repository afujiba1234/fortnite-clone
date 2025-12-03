# Fortnite Clone - Multiplayer Setup

## 🎮 How to Run Multiplayer

### Step 1: Start the Server

Open a terminal and run:

```bash
cd server
node index.js
```

You should see: `🎮 Fortnite Clone Server running on port 3001`

### Step 2: Start the Game Client

In a **new terminal**, run:

```bash
npm run dev
```

The game will open at `http://localhost:5173`

### Step 3: Test Multiplayer

1. Open the game in your browser
2. Click to start playing
3. Open a **second browser window** (or incognito window) to `http://localhost:5173`
4. Click to start in the second window
5. You should now see the other player as a **blue capsule** moving around!

## 🎯 Features

### Multiplayer
- ✅ Real-time player synchronization
- ✅ See other players move
- ✅ Player health/shield sync
- ✅ Up to 10 players supported

### Gameplay
- ✅ FPS controls (WASD + Mouse)
- ✅ Building system (Q to toggle, 1/2/3 for structures)
- ✅ Combat (Left click to shoot)
- ✅ Sprint (Shift)
- ✅ Jump (Space)
- ✅ Health & Shield system
- ✅ Death & Respawn

## 🔧 Troubleshooting

### "Can't connect to server"
- Make sure the server is running (`cd server && node index.js`)
- Check that port 3001 is not in use

### "I don't see other players"
- Make sure both clients are connected (check browser console for "✅ Connected to server")
- Try refreshing both windows

### "Game is laggy"
- This is a basic implementation - lag is expected with more than 2-3 players
- For better performance, consider upgrading to a production server

## 📝 Notes

- This is a **prototype** multiplayer implementation
- Best for 2-10 players on local network
- Server is client-authoritative (not production-ready)
- No lag compensation or prediction implemented

## 🚀 Next Steps

To make this production-ready:
1. Add server-authoritative physics
2. Implement lag compensation
3. Add matchmaking/lobby system
4. Deploy to a cloud server (Railway, Heroku, AWS)
5. Add anti-cheat measures
