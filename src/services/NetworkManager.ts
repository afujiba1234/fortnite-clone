import { io, Socket } from 'socket.io-client';

class NetworkManager {
    private socket: Socket | null = null;
    private playerId: string | null = null;
    private callbacks: Map<string, Function> = new Map();

    connect(serverUrl?: string) {
        // Use provided URL, or environment variable, or default to localhost
        const url = serverUrl || import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
        this.socket = io(url);

        console.log(`🔌 Connecting to server: ${url}`);

        this.socket.on('connect', () => {
            console.log('✅ Connected to server');
        });

        this.socket.on('init', (data) => {
            this.playerId = data.playerId;
            console.log('🎮 Player ID:', this.playerId);
            this.trigger('init', data);
        });

        this.socket.on('playerJoined', (player) => {
            console.log('👤 Player joined:', player.id);
            this.trigger('playerJoined', player);
        });

        this.socket.on('playerLeft', (playerId) => {
            console.log('👋 Player left:', playerId);
            this.trigger('playerLeft', playerId);
        });

        this.socket.on('playerMoved', (data) => {
            this.trigger('playerMoved', data);
        });

        this.socket.on('playerHealthChanged', (data) => {
            this.trigger('playerHealthChanged', data);
        });

        this.socket.on('playerShot', (data) => {
            this.trigger('playerShot', data);
        });

        this.socket.on('buildingPlaced', (building) => {
            this.trigger('buildingPlaced', building);
        });

        this.socket.on('playerRespawned', (data) => {
            this.trigger('playerRespawned', data);
        });

        this.socket.on('disconnect', () => {
            console.log('❌ Disconnected from server');
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    // Event emitters
    sendPlayerUpdate(position: [number, number, number], rotation: [number, number, number]) {
        this.socket?.emit('playerUpdate', { position, rotation });
    }

    sendPlayerDamage(health: number, shield: number) {
        this.socket?.emit('playerDamaged', { health, shield });
    }

    sendPlayerShot(origin: [number, number, number], direction: [number, number, number]) {
        this.socket?.emit('playerShot', { origin, direction });
    }

    sendBuildingPlaced(type: string, position: [number, number, number], rotation: [number, number, number]) {
        this.socket?.emit('buildingPlaced', { type, position, rotation });
    }

    sendPlayerRespawn() {
        this.socket?.emit('playerRespawned');
    }

    // Event listeners
    on(event: string, callback: Function) {
        this.callbacks.set(event, callback);
    }

    off(event: string) {
        this.callbacks.delete(event);
    }

    private trigger(event: string, data?: any) {
        const callback = this.callbacks.get(event);
        if (callback) {
            callback(data);
        }
    }

    getPlayerId() {
        return this.playerId;
    }

    isConnected() {
        return this.socket?.connected || false;
    }
}

// Singleton instance
export const networkManager = new NetworkManager();
