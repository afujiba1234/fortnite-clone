const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow connections from any origin
        methods: ["GET", "POST"]
    }
});

const players = {};
const buildings = [];

io.on('connection', (socket) => {
    console.log('Player connected:', socket.id);

    // Initialize new player
    players[socket.id] = {
        id: socket.id,
        position: [0, 2, 0],
        rotation: [0, 0, 0],
        health: 100,
        shield: 50,
        isBuildMode: false
    };

    // Send current game state to new player
    socket.emit('init', {
        playerId: socket.id,
        players: players,
        buildings: buildings
    });

    // Notify others of new player
    socket.broadcast.emit('playerJoined', players[socket.id]);

    // Handle player movement
    socket.on('playerUpdate', (data) => {
        if (players[socket.id]) {
            players[socket.id].position = data.position;
            players[socket.id].rotation = data.rotation;

            // Broadcast to others
            socket.broadcast.emit('playerMoved', {
                id: socket.id,
                position: data.position,
                rotation: data.rotation
            });
        }
    });

    // Handle player damage
    socket.on('playerDamaged', (data) => {
        if (players[socket.id]) {
            players[socket.id].health = data.health;
            players[socket.id].shield = data.shield;

            // Broadcast to others
            socket.broadcast.emit('playerHealthChanged', {
                id: socket.id,
                health: data.health,
                shield: data.shield
            });
        }
    });

    // Handle shooting
    socket.on('playerShot', (data) => {
        // Broadcast to others
        socket.broadcast.emit('playerShot', {
            id: socket.id,
            origin: data.origin,
            direction: data.direction
        });
    });

    // Handle building placement
    socket.on('buildingPlaced', (data) => {
        buildings.push({
            id: buildings.length,
            type: data.type,
            position: data.position,
            rotation: data.rotation
        });

        // Broadcast to all including sender
        io.emit('buildingPlaced', buildings[buildings.length - 1]);
    });

    // Handle player respawn
    socket.on('playerRespawned', () => {
        if (players[socket.id]) {
            players[socket.id].health = 100;
            players[socket.id].shield = 50;
            players[socket.id].position = [0, 2, 0];

            socket.broadcast.emit('playerRespawned', {
                id: socket.id,
                position: [0, 2, 0]
            });
        }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        console.log('Player disconnected:', socket.id);
        delete players[socket.id];
        io.emit('playerLeft', socket.id);
    });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`🎮 Fortnite Clone Server running on port ${PORT}`);
    console.log(`📡 Local: http://localhost:${PORT}`);
    console.log(`📡 Network: Connect from other devices using your IP address`);
});
