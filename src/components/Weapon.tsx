import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useGameStore } from "../store/gameStore";

export function Weapon() {
    const { isBuildMode } = useGameStore();
    const { camera, scene } = useThree();
    const raycaster = useRef(new THREE.Raycaster());

    useEffect(() => {
        const handleMouseDown = (e: MouseEvent) => {
            if (isBuildMode || e.button !== 0) return;

            // Raycast from center of screen
            raycaster.current.setFromCamera(new THREE.Vector2(0, 0), camera);
            const intersects = raycaster.current.intersectObjects(scene.children, true);

            if (intersects.length > 0) {
                // Check if we hit something relevant (e.g., a target or enemy)
                const firstHit = intersects.find((hit) => hit.object.userData.type !== "player");
                if (firstHit) {
                    console.log("Hit:", firstHit.object.name || firstHit.object.userData.type || "Unknown object");

                    // Check the hit object and its parent for enemy userData
                    const hitObject = firstHit.object;
                    const parentObject = hitObject.parent;

                    // If it's an enemy (check both object and parent)
                    if (hitObject.userData.type === "enemy" && hitObject.userData.takeDamage) {
                        hitObject.userData.takeDamage(34);
                        console.log("Damaged enemy!");
                    } else if (parentObject && parentObject.userData.type === "enemy" && parentObject.userData.takeDamage) {
                        parentObject.userData.takeDamage(34);
                        console.log("Damaged enemy (via parent)!");
                    }

                    // If it's a target, destroy it (simple logic for now)
                    if (firstHit.object.userData.type === "target") {
                        firstHit.object.visible = false;
                    }
                }
            }
        };

        window.addEventListener("mousedown", handleMouseDown);
        return () => window.removeEventListener("mousedown", handleMouseDown);
    }, [isBuildMode, camera, scene]);

    if (isBuildMode) return null;

    return (
        <group position={[0, 0, 0]} parent={camera}>
            {/* Simple Gun Model attached to camera */}
            <mesh position={[0.4, -0.3, -0.6]} rotation={[0, -0.1, 0]}>
                <boxGeometry args={[0.1, 0.15, 0.6]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    );
}
