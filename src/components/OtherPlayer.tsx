import { useRef, useState, useEffect } from "react";
import { RigidBody, CapsuleCollider } from "@react-three/rapier";
import * as THREE from "three";

interface OtherPlayerProps {
    id: string;
    position: [number, number, number];
    rotation: [number, number, number];
    health: number;
    shield: number;
}

export function OtherPlayer({ id, position, rotation, health }: OtherPlayerProps) {
    const [currentPosition, setCurrentPosition] = useState(position);
    const [currentRotation, setCurrentRotation] = useState(rotation);

    // Smooth interpolation
    useEffect(() => {
        setCurrentPosition(position);
        setCurrentRotation(rotation);
    }, [position, rotation]);

    // Color based on health
    const color = health > 50 ? "blue" : health > 25 ? "yellow" : "red";

    return (
        <RigidBody type="fixed" position={currentPosition as any} rotation={currentRotation as any}>
            <CapsuleCollider args={[0.5, 0.5]} />
            <mesh castShadow>
                <capsuleGeometry args={[0.5, 1, 4, 8]} />
                <meshStandardMaterial color={color} />
            </mesh>
            {/* Name tag */}
            <mesh position={[0, 2, 0]}>
                <planeGeometry args={[1, 0.3]} />
                <meshBasicMaterial color="white" />
            </mesh>
        </RigidBody>
    );
}
