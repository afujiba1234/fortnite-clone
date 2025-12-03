import { RigidBody } from "@react-three/rapier";

const GRID_SIZE = 4;

function Wall({ position, rotation = [0, 0, 0], scale = 1 }: { position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
    return (
        <RigidBody type="fixed" position={position} rotation={rotation} colliders="cuboid">
            <mesh>
                <boxGeometry args={[GRID_SIZE * scale, GRID_SIZE * scale, 0.1]} />
                <meshStandardMaterial color="#8B4513" />
            </mesh>
        </RigidBody>
    );
}

function Floor({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
    return (
        <RigidBody type="fixed" position={position} colliders="cuboid">
            <mesh>
                <boxGeometry args={[GRID_SIZE * scale, 0.1, GRID_SIZE * scale]} />
                <meshStandardMaterial color="#A0522D" />
            </mesh>
        </RigidBody>
    );
}

function Ramp({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
    return (
        <RigidBody type="fixed" position={position} rotation={rotation} colliders="cuboid">
            <mesh>
                <boxGeometry args={[GRID_SIZE, 0.1, GRID_SIZE * 1.414]} />
                <meshStandardMaterial color="#CD853F" />
            </mesh>
        </RigidBody>
    );
}

export function Map() {
    return (
        <group>
            {/* Large Apartment Building - 3 stories */}
            <group position={[-20, 0, -20]}>
                {/* Ground Floor */}
                <Wall position={[0, 2, -4]} scale={2} />
                <Wall position={[0, 2, 4]} scale={2} />
                <Wall position={[-4, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Wall position={[4, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Floor position={[0, 4, 0]} scale={2} />

                {/* Second Floor */}
                <Wall position={[0, 6, -4]} scale={2} />
                <Wall position={[0, 6, 4]} scale={2} />
                <Wall position={[-4, 6, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Wall position={[4, 6, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Floor position={[0, 8, 0]} scale={2} />

                {/* Third Floor */}
                <Wall position={[0, 10, -4]} scale={2} />
                <Wall position={[0, 10, 4]} scale={2} />
                <Wall position={[-4, 10, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Wall position={[4, 10, 0]} rotation={[0, Math.PI / 2, 0]} scale={2} />
                <Floor position={[0, 12, 0]} scale={2} />

                {/* Ramps */}
                <Ramp position={[-2, 2, 0]} rotation={[-Math.PI / 4, 0, 0]} />
                <Ramp position={[2, 6, 0]} rotation={[-Math.PI / 4, 0, 0]} />
            </group>

            {/* Tall Tower */}
            <group position={[-10, 0, -10]}>
                {/* Level 1 */}
                <Wall position={[0, 2, -2]} />
                <Wall position={[0, 2, 2]} />
                <Wall position={[-2, 2, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Wall position={[2, 2, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Floor position={[0, 4, 0]} />

                {/* Level 2 */}
                <Wall position={[0, 6, -2]} />
                <Wall position={[0, 6, 2]} />
                <Wall position={[-2, 6, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Wall position={[2, 6, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Floor position={[0, 8, 0]} />

                {/* Level 3 */}
                <Wall position={[0, 10, -2]} />
                <Wall position={[0, 10, 2]} />
                <Wall position={[-2, 10, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Wall position={[2, 10, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Floor position={[0, 12, 0]} />

                <Ramp position={[0, 2, 0]} rotation={[-Math.PI / 4, 0, 0]} />
                <Ramp position={[0, 6, 0]} rotation={[-Math.PI / 4, 0, 0]} />
            </group>

            {/* Large Warehouse */}
            <group position={[20, 0, -15]}>
                <Wall position={[0, 3, -6]} scale={1.5} />
                <Wall position={[0, 3, 6]} scale={1.5} />
                <Wall position={[-6, 3, 0]} rotation={[0, Math.PI / 2, 0]} scale={3} />
                <Wall position={[6, 3, 0]} rotation={[0, Math.PI / 2, 0]} scale={3} />
                <Floor position={[0, 6, 0]} scale={3} />
            </group>

            {/* Medium House */}
            <group position={[15, 0, 15]}>
                <Wall position={[0, 2, -3]} scale={1.5} />
                <Wall position={[0, 2, 3]} scale={1.5} />
                <Wall position={[-3, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.5} />
                <Floor position={[0, 4, 0]} scale={1.5} />
                {/* Open front */}
            </group>

            {/* Small Shack */}
            <group position={[-15, 0, 20]}>
                <Wall position={[0, 2, -2]} />
                <Wall position={[-2, 2, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Wall position={[2, 2, 0]} rotation={[0, Math.PI / 2, 0]} />
                <Floor position={[0, 4, 0]} />
            </group>

            {/* Two-Story Building */}
            <group position={[0, 0, -25]}>
                {/* First Floor */}
                <Wall position={[0, 2, -3]} scale={1.5} />
                <Wall position={[0, 2, 3]} scale={1.5} />
                <Wall position={[-3, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.5} />
                <Wall position={[3, 2, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.5} />
                <Floor position={[0, 4, 0]} scale={1.5} />

                {/* Second Floor */}
                <Wall position={[0, 6, -3]} scale={1.5} />
                <Wall position={[0, 6, 3]} scale={1.5} />
                <Wall position={[-3, 6, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.5} />
                <Wall position={[3, 6, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.5} />
                <Floor position={[0, 8, 0]} scale={1.5} />

                <Ramp position={[0, 2, 0]} rotation={[-Math.PI / 4, 0, 0]} />
            </group>

            {/* Random obstacles */}
            <RigidBody type="fixed" position={[5, 1.5, -5]} colliders="cuboid">
                <mesh>
                    <boxGeometry args={[3, 3, 3]} />
                    <meshStandardMaterial color="gray" />
                </mesh>
            </RigidBody>
            <RigidBody type="fixed" position={[-5, 1, 5]} colliders="cuboid">
                <mesh>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial color="gray" />
                </mesh>
            </RigidBody>
            <RigidBody type="fixed" position={[10, 1, -8]} colliders="cuboid">
                <mesh>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial color="gray" />
                </mesh>
            </RigidBody>
        </group>
    );
}
