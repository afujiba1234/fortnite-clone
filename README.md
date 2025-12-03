# Fortnite Clone

A browser-based Fortnite clone with multiplayer support built with React, Three.js, and Socket.IO.

## 🎮 Play Now

**Live Demo:** [Coming Soon - Deploy using instructions below]

## ✨ Features

- 🎯 First-person shooter gameplay
- 🏗️ Building system (walls, floors, ramps)
- 🤝 Real-time multiplayer (up to 10 players)
- 💪 Health & shield system
- 🎨 Large explorable map with buildings
- 🌳 Environmental details (trees, rocks)
- ⚔️ Combat with enemies
- 💀 Death & respawn system

## 🚀 Quick Start (Local)

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd fortnite-clone

# Install dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..
```

### Running Locally

**Terminal 1 - Start Server:**
```bash
cd server
node index.js
```

**Terminal 2 - Start Game:**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser!

## 🌐 Deploy Online

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Deploy:**
```bash
./deploy.sh
```

This will deploy:
- Server to Railway (free)
- Game to Vercel (free)

## 🎮 Controls

- **WASD** - Move
- **Mouse** - Look around
- **Space** - Jump
- **Shift** - Sprint
- **Q** - Toggle build mode
- **1, 2, 3** - Select structure (wall, floor, ramp)
- **Left Click** - Shoot / Place building

## 📁 Project Structure

```
fortnite-clone/
├── src/                    # Game source code
│   ├── components/         # React components
│   ├── services/          # Network manager
│   └── store/             # Game state
├── server/                # Multiplayer server
│   └── index.js          # Socket.IO server
└── public/               # Static assets
```

## 🛠️ Tech Stack

**Frontend:**
- React + TypeScript
- Three.js (3D graphics)
- React Three Fiber
- Rapier (physics)
- Socket.IO Client

**Backend:**
- Node.js
- Express
- Socket.IO

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Feel free to open issues or PRs.

## 🎯 Roadmap

- [ ] More weapons
- [ ] Inventory system
- [ ] Resource gathering
- [ ] Storm/safe zone
- [ ] Voice chat
- [ ] Mobile support
- [ ] Better graphics
- [ ] More maps

---

Made with ❤️ using React and Three.js
