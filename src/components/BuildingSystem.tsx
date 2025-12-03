import * as THREE from "three";
import { useState, useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useGameStore } from "../store/gameStore";

const GRID_SIZE = 4; // Size of each building block

export function BuildingSystem() {
    const { isBuildMode, selectedStructure } = useGameStore();
    const { camera } = useThree();
    const [previewPos, setPreviewPos] = useState<THREE.Vector3 | null>(null);
    const [previewRot, setPreviewRot] = useState<THREE.Euler>(new THREE.Euler(0, 0, 0));
    const [structures, setStructures] = useState<{ id: string; type: string; position: THREE.Vector3; rotation: THREE.Euler }[]>([]);

    // Raycaster for placement
    const raycaster = useRef(new THREE.Raycaster());

    useFrame(() => {
        if (!isBuildMode) {
            setPreviewPos(null);
            return;
        }

        // Raycast from center of screen
        raycaster.current.setFromCamera(new THREE.Vector2(0, 0), camera);

        // Simple grid snapping
        const direction = new THREE.Vector3();
        camera.getWorldDirection(direction);
        const targetPos = camera.position.clone().add(direction.multiplyScalar(5));

        const snappedX = Math.round(targetPos.x / GRID_SIZE) * GRID_SIZE;
        const snappedY = Math.round(targetPos.y / GRID_SIZE) * GRID_SIZE;
        const snappedZ = Math.round(targetPos.z / GRID_SIZE) * GRID_SIZE;

        setPreviewPos(new THREE.Vector3(snappedX, snappedY + GRID_SIZE / 2, snappedZ));

        // Rotation based on player facing
        const angle = Math.atan2(direction.x, direction.z);
        const snapAngle = Math.round(angle / (Math.PI / 2)) * (Math.PI / 2);

        let rot = new THREE.Euler(0, snapAngle, 0);

        if (selectedStructure === "floor") {
            setPreviewPos(new THREE.Vector3(snappedX, snappedY, snappedZ)); // Floors are at the bottom of the cell
            rot = new THREE.Euler(0, 0, 0); // Floors don't rotate with player facing usually, or just flat
        } else if (selectedStructure === "ramp") {
            // Ramp rotation is tricky, needs to face up/down/left/right
            // For now, simple 45 degree incline based on facing
            rot = new THREE.Euler(-Math.PI / 4, snapAngle, 0);
        }

        setPreviewRot(rot);
    });

    useEffect(() => {
        const handleMouseDown = (e: MouseEvent) => {
            if (isBuildMode && previewPos && e.button === 0) {
                setStructures((prev) => [
                    ...prev,
                    {
                        id: Math.random().toString(),
                        type: selectedStructure,
                        position: previewPos,
                        rotation: previewRot,
                    },
                ]);
            }
        };

        window.addEventListener("mousedown", handleMouseDown);
        return () => window.removeEventListener("mousedown", handleMouseDown);
    }, [isBuildMode, previewPos, previewRot, selectedStructure]);

    const getGeometryArgs = (type: string): [number, number, number] => {
        if (type === "floor") return [GRID_SIZE, 0.1, GRID_SIZE];
        if (type === "ramp") return [GRID_SIZE, 0.1, GRID_SIZE * 1.414]; // Hypotenuse
        return [GRID_SIZE, GRID_SIZE, 0.1]; // Wall
    };

    const getMaterialProps = (type: string) => {
        // Wood (Wall), Brick (Floor), Metal (Ramp) - arbitrary mapping for now based on slot
        // Actually, let's map structure type to material
        // We only have "wall", "floor", "ramp" types in store, not materials.
        // Let's assume:
        // Wall -> Wood
        // Floor -> Brick
        // Ramp -> Metal
        // Or just distinct colors for now.

        if (type === "wall") return { color: "#8D6E63" }; // Wood brown
        if (type === "floor") return { color: "#BCAAA4" }; // Stone/Brick greyish
        if (type === "ramp") return { color: "#90A4AE" }; // Metal blue-grey
        return { color: "white" };
    };

    return (
        <>
            {/* Preview Mesh */}
            {isBuildMode && previewPos && (
                <mesh position={previewPos} rotation={previewRot}>
                    <boxGeometry args={getGeometryArgs(selectedStructure)} />
                    <meshBasicMaterial color="#2196F3" transparent opacity={0.5} />
                </mesh>
            )}

            {/* Placed Structures */}
            {structures.map((s) => (
                <RigidBody key={s.id} type="fixed" position={s.position} rotation={s.rotation} colliders="cuboid">
                    <mesh>
                        <boxGeometry args={getGeometryArgs(s.type)} />
                        <meshStandardMaterial {...getMaterialProps(s.type)} />
                    </mesh>
                </RigidBody>
            ))}
        </>
    );
}
