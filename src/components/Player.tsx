import * as THREE from "three";
import { useRef, forwardRef, useImperativeHandle } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody, CapsuleCollider, RapierRigidBody } from "@react-three/rapier";
import { useKeyboardControls } from "@react-three/drei";
import { networkManager } from "../services/NetworkManager";

const SPEED = 5;
const JUMP_FORCE = 5;

export const Player = forwardRef<RapierRigidBody, { position?: [number, number, number] }>(({ position = [0, 5, 0] }, ref) => {
    const rigidBody = useRef<RapierRigidBody>(null);
    const [, get] = useKeyboardControls();

    useImperativeHandle(ref, () => rigidBody.current!);

    useFrame((state) => {
        if (!rigidBody.current) return;

        const { forward, backward, left, right, jump, sprint } = get();

        // Movement logic
        const velocity = rigidBody.current.linvel();
        const camera = state.camera;

        // Sprint logic
        const currentSpeed = sprint ? SPEED * 1.8 : SPEED;

        // Dynamic FOV
        const targetFov = sprint ? 65 : 50;
        if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
            (camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.lerp((camera as THREE.PerspectiveCamera).fov, targetFov, 0.1);
            camera.updateProjectionMatrix();
        }

        // Calculate movement direction based on camera
        const frontVector = new THREE.Vector3(0, 0, Number(backward) - Number(forward));
        const sideVector = new THREE.Vector3(Number(left) - Number(right), 0, 0);
        const direction = new THREE.Vector3();

        direction
            .subVectors(frontVector, sideVector)
            .normalize()
            .multiplyScalar(currentSpeed)
            .applyEuler(camera.rotation);

        // Apply movement (keep vertical velocity for gravity)
        rigidBody.current.setLinvel(
            { x: direction.x, y: velocity.y, z: direction.z },
            true
        );

        // Jump
        if (jump && Math.abs(velocity.y) < 0.1) {
            rigidBody.current.setLinvel({ x: velocity.x, y: JUMP_FORCE, z: velocity.z }, true);
        }

        // Camera follow for FPS
        if (rigidBody.current) {
            const playerPos = rigidBody.current.translation();
            state.camera.position.set(playerPos.x, playerPos.y + 0.8, playerPos.z);

            // Send position to server (throttled to ~20 updates/sec)
            if (state.clock.elapsedTime % 0.05 < 0.016) {
                const rotation = state.camera.rotation;
                networkManager.sendPlayerUpdate(
                    [playerPos.x, playerPos.y, playerPos.z],
                    [rotation.x, rotation.y, rotation.z]
                );
            }
        }
    });

    return (
        <RigidBody ref={rigidBody} position={position} colliders={false} enabledRotations={[false, false, false]}>
            <CapsuleCollider args={[0.5, 0.5]} />
            <mesh castShadow visible={false}>
                <capsuleGeometry args={[0.5, 1, 4, 8]} />
                <meshStandardMaterial color="blue" />
            </mesh>
        </RigidBody>
    );
});
