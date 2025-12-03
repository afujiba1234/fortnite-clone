import { Canvas } from "@react-three/fiber";
import { Sky, PointerLockControls, KeyboardControls } from "@react-three/drei";
import { Physics, RigidBody } from "@react-three/rapier";
import { Player } from "./components/Player";
import { BuildingSystem } from "./components/BuildingSystem";
import { Weapon } from "./components/Weapon";
import { Enemy } from "./components/Enemy";
import { Map } from "./components/Map";
import { OtherPlayer } from "./components/OtherPlayer";
import { HUD } from "./components/HUD";
import { useEffect, useRef, useState } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { RapierRigidBody } from "@react-three/rapier";
import { useGameStore } from "./store/gameStore";
import { networkManager } from "./services/NetworkManager";

export default function App() {
  const map = [
    { name: "forward", keys: ["ArrowUp", "w", "W"] },
    { name: "backward", keys: ["ArrowDown", "s", "S"] },
    { name: "left", keys: ["ArrowLeft", "a", "A"] },
    { name: "right", keys: ["ArrowRight", "d", "D"] },
    { name: "jump", keys: ["Space"] },
    { name: "sprint", keys: ["Shift"] },
    { name: "toggleBuild", keys: ["q", "Q"] },
    { name: "slot1", keys: ["1"] },
    { name: "slot2", keys: ["2"] },
    { name: "slot3", keys: ["3"] },
  ];

  const playerRef = useRef<RapierRigidBody>(null);
  const [otherPlayers, setOtherPlayers] = useState<Record<string, any>>({});

  // Connect to multiplayer server
  useEffect(() => {
    networkManager.connect();

    networkManager.on('init', (data: any) => {
      const players: Record<string, any> = {};
      Object.keys(data.players).forEach(id => {
        if (id !== data.playerId) {
          players[id] = data.players[id];
        }
      });
      setOtherPlayers(players);
    });

    networkManager.on('playerJoined', (player: any) => {
      setOtherPlayers(prev => ({ ...prev, [player.id]: player }));
    });

    networkManager.on('playerLeft', (playerId: string) => {
      setOtherPlayers(prev => {
        const newPlayers = { ...prev };
        delete newPlayers[playerId];
        return newPlayers;
      });
    });

    networkManager.on('playerMoved', (data: any) => {
      setOtherPlayers(prev => {
        if (prev[data.id]) {
          return {
            ...prev,
            [data.id]: { ...prev[data.id], position: data.position, rotation: data.rotation }
          };
        }
        return prev;
      });
    });

    networkManager.on('playerHealthChanged', (data: any) => {
      setOtherPlayers(prev => {
        if (prev[data.id]) {
          return {
            ...prev,
            [data.id]: { ...prev[data.id], health: data.health, shield: data.shield }
          };
        }
        return prev;
      });
    });

    return () => {
      networkManager.disconnect();
    };
  }, []);

  return (
    <KeyboardControls map={map}>
      <GameLogic />
      <Canvas shadows camera={{ position: [0, 5, 10], fov: 75 }}>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} castShadow />
        <Physics gravity={[0, -9.81, 0]}>
          {/* Ground */}
          <RigidBody type="fixed" colliders="cuboid">
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
              <planeGeometry args={[100, 100]} />
              <meshStandardMaterial color="green" />
            </mesh>
          </RigidBody>

          {/* Player */}
          <Player ref={playerRef} position={[0, 2, 0]} />

          {/* Building System */}
          <BuildingSystem />

          {/* Weapon */}
          <Weapon />

          {/* Other Players */}
          {Object.values(otherPlayers).map((player) => (
            <OtherPlayer
              key={player.id}
              id={player.id}
              position={player.position}
              rotation={player.rotation}
              health={player.health}
              shield={player.shield}
            />
          ))}

          {/* Map with buildings - NO ENEMIES to avoid errors */}
          <Map />
        </Physics>
        <PointerLockControls />
      </Canvas>
      <HUD />
    </KeyboardControls>
  );
}

function GameLogic() {
  const toggleBuildMode = useGameStore((state) => state.toggleBuildMode);
  const [subscribeKeys] = useKeyboardControls();

  useEffect(() => {
    return subscribeKeys(
      (state) => state.toggleBuild,
      (pressed) => {
        if (pressed) {
          toggleBuildMode();
        }
      }
    );
  }, [toggleBuildMode, subscribeKeys]);

  useEffect(() => {
    return subscribeKeys(
      (state) => {
        if (state.slot1) return "wall";
        if (state.slot2) return "floor";
        if (state.slot3) return "ramp";
        return null;
      },
      (value) => {
        if (value) useGameStore.getState().setStructure(value as any);
      }
    );
  }, [subscribeKeys]);

  return null;
}
