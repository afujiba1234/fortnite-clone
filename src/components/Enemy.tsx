import * as THREE from "three";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody, CapsuleCollider, RapierRigidBody } from "@react-three/rapier";
import { useGameStore } from "../store/gameStore";

const ENEMY_SPEED = 3;
const ATTACK_RANGE = 2;
const ATTACK_COOLDOWN = 1000;
const DAMAGE = 10;
const ENEMY_HEALTH = 100;

export function Enemy({ position, playerRef }: { position: [number, number, number]; playerRef: React.RefObject<RapierRigidBody | null> }) {
    const rigidBody = useRef<RapierRigidBody>(null);
    const [lastAttackTime, setLastAttackTime] = useState(0);
    const [health, setHealth] = useState(ENEMY_HEALTH);
    const takeDamage = useGameStore((state) => state.takeDamage);

    useFrame(() => {
        // Early return if dead or refs not ready
        if (health <= 0) return;
        if (!rigidBody.current) return;
        if (!playerRef.current) return;

        try {
            const enemyPos = rigidBody.current.translation();
            const playerPos = playerRef.current.translation();

            const direction = new THREE.Vector3(
                playerPos.x - enemyPos.x,
                0,
                playerPos.z - enemyPos.z
            );

            const distance = direction.length();

            if (distance < ATTACK_RANGE) {
                const now = Date.now();
                if (now - lastAttackTime > ATTACK_COOLDOWN) {
                    takeDamage(DAMAGE);
                    setLastAttackTime(now);
                }
                rigidBody.current.setLinvel({ x: 0, y: rigidBody.current.linvel().y, z: 0 }, true);
            } else {
                direction.normalize().multiplyScalar(ENEMY_SPEED);
                rigidBody.current.setLinvel(
                    { x: direction.x, y: rigidBody.current.linvel().y, z: direction.z },
                    true
                );
            }

            const angle = Math.atan2(direction.x, direction.z);
            rigidBody.current.setRotation({ x: 0, y: angle, z: 0, w: 1 }, true);
        } catch (error) {
            console.error("Enemy update error:", error);
        }
    });

    // Don't render if dead
    if (health <= 0) {
        return null;
    }

    return (
        <RigidBody
            ref={rigidBody}
            position={position}
            colliders={false}
            enabledRotations={[false, true, false]}
            userData={{
                type: "enemy",
                takeDamage: (amount: number) => {
                    setHealth(prev => Math.max(0, prev - amount));
                }
            }}
        >
            <CapsuleCollider args={[0.5, 0.5]} />
            <mesh castShadow userData={{ type: "enemy" }}>
                <capsuleGeometry args={[0.5, 1, 4, 8]} />
                <meshStandardMaterial color={health > 50 ? "red" : health > 25 ? "orange" : "darkred"} />
            </mesh>
        </RigidBody>
    );
}
