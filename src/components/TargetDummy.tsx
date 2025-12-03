import { RigidBody } from "@react-three/rapier";

export function TargetDummy({ position }: { position: [number, number, number] }) {
    return (
        <RigidBody type="fixed" position={position} colliders="cuboid">
            <mesh userData={{ type: "target" }}>
                <boxGeometry args={[1, 2, 1]} />
                <meshStandardMaterial color="red" />
            </mesh>
        </RigidBody>
    );
}
