import { RigidBody } from "@react-three/rapier";
import { useState } from "react";

function Tree({ position }: { position: [number, number, number] }) {
    // const [visible, setVisible] = useState(true);

    // if (!visible) return null;

    return (
        <RigidBody type="fixed" position={position} colliders="hull">
            <group onClick={(e) => {
                e.stopPropagation();
                // Simple destruction logic: hide on click (shoot)
                // In a real game, this would take damage
                // setVisible(false); 
                // Actually, let's not make them destructible by click yet, as building placement also clicks.
                // Weapon raycast handles destruction if we add userData.
            }} userData={{ type: "tree" }}>
                {/* Trunk */}
                <mesh position={[0, 1, 0]} castShadow receiveShadow>
                    <cylinderGeometry args={[0.5, 0.5, 2]} />
                    <meshStandardMaterial color="#5D4037" />
                </mesh>
                {/* Leaves */}
                <mesh position={[0, 3, 0]} castShadow receiveShadow>
                    <coneGeometry args={[2, 4, 8]} />
                    <meshStandardMaterial color="#2E7D32" />
                </mesh>
            </group>
        </RigidBody>
    );
}

function Rock({ position }: { position: [number, number, number] }) {
    return (
        <RigidBody type="fixed" position={position} colliders="hull">
            <mesh castShadow receiveShadow userData={{ type: "rock" }}>
                <dodecahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color="#757575" />
            </mesh>
        </RigidBody>
    );
}

export function Environment() {
    return (
        <group>
            {/* Trees */}
            <Tree position={[-15, 0, -15]} />
            <Tree position={[-20, 0, -10]} />
            <Tree position={[-12, 0, -20]} />
            <Tree position={[15, 0, -15]} />
            <Tree position={[20, 0, -5]} />
            <Tree position={[10, 0, 20]} />

            {/* Rocks */}
            <Rock position={[5, 0.5, 15]} />
            <Rock position={[-8, 0.5, 12]} />
            <Rock position={[12, 0.5, 5]} />
        </group>
    );
}
