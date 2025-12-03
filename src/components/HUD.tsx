import { useGameStore } from "../store/gameStore";
import { useState, useEffect } from "react";

export function HUD() {
    const { isBuildMode, selectedStructure, health, shield, respawn } = useGameStore();
    const [locked, setLocked] = useState(false);

    useEffect(() => {
        const onLock = () => setLocked(true);
        const onUnlock = () => setLocked(false);
        const handlePointerLockChange = () => {
            if (document.pointerLockElement) onLock();
            else onUnlock();
        };
        document.addEventListener("pointerlockchange", handlePointerLockChange);
        if (document.pointerLockElement) {
            onLock();
        }
        return () => {
            document.removeEventListener("pointerlockchange", handlePointerLockChange);
        };
    }, []);

    // Death screen
    if (health <= 0) {
        return (
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0,0,0,0.8)",
                color: "white",
                zIndex: 1000,
            }}>
                <div style={{
                    fontSize: "4rem",
                    fontFamily: "Impact, sans-serif",
                    textTransform: "uppercase",
                    marginBottom: "2rem",
                    color: "#ff0000",
                    textShadow: "4px 4px 0px black"
                }}>
                    You Died
                </div>
                <button
                    onClick={() => {
                        respawn();
                        // Unlock pointer so user can click again to lock
                        if (document.pointerLockElement) {
                            document.exitPointerLock();
                        }
                    }}
                    style={{
                        fontSize: "1.5rem",
                        fontFamily: "Impact, sans-serif",
                        textTransform: "uppercase",
                        padding: "15px 40px",
                        backgroundColor: "#2196F3",
                        color: "white",
                        border: "3px solid white",
                        borderRadius: "5px",
                        cursor: "pointer",
                        transform: "skewX(-10deg)",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.5)"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#1976D2"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#2196F3"}
                >
                    <div style={{ transform: "skewX(10deg)" }}>Click to Respawn</div>
                </button>
            </div>
        );
    }

    if (!locked) {
        return (
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0,0,0,0.7)",
                color: "white",
                fontSize: "2rem",
                fontFamily: "Impact, sans-serif",
                textTransform: "uppercase",
                letterSpacing: "2px",
                zIndex: 1000,
                pointerEvents: "none"
            }}>
                Click to Start
            </div>
        );
    }

    return (
        <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "20px",
            color: "white",
            fontFamily: "Arial, sans-serif", // Fallback, ideally a custom font
            fontWeight: "bold",
            textShadow: "2px 2px 0px black"
        }}>
            {/* Top Bar */}
            <div style={{ display: "flex", gap: "20px" }}>
                <div style={{
                    background: health > 50 ? "rgba(0, 255, 0, 0.8)" : health > 25 ? "rgba(255, 255, 0, 0.8)" : "rgba(255, 0, 0, 0.8)",
                    padding: "5px 20px",
                    transform: "skewX(-20deg)",
                    border: "2px solid black"
                }}>
                    <div style={{ transform: "skewX(20deg)" }}>Health: {health}</div>
                </div>
                <div style={{
                    background: shield > 0 ? "rgba(0, 100, 255, 0.8)" : "rgba(50, 50, 50, 0.8)",
                    padding: "5px 20px",
                    transform: "skewX(-20deg)",
                    border: "2px solid black"
                }}>
                    <div style={{ transform: "skewX(20deg)" }}>Shield: {shield}</div>
                </div>
            </div>

            {/* Crosshair */}
            <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "8px",
                height: "8px",
                backgroundColor: "white",
                borderRadius: "50%",
                transform: "translate(-50%, -50%)",
                border: "1px solid black",
                boxShadow: "0 0 4px black"
            }} />

            {/* Bottom Bar */}
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", alignItems: "flex-end" }}>
                <div style={{
                    background: isBuildMode ? "rgba(0,0,0,0.5)" : "rgba(255, 255, 0, 0.8)",
                    padding: "10px 20px",
                    transform: "skewX(-10deg)",
                    border: "2px solid black",
                    color: isBuildMode ? "gray" : "black"
                }}>
                    <div style={{ transform: "skewX(10deg)" }}>WEAPON</div>
                </div>

                <div style={{
                    background: isBuildMode ? "rgba(33, 150, 243, 0.9)" : "rgba(0,0,0,0.5)",
                    padding: "10px 20px",
                    transform: "skewX(-10deg)",
                    border: "2px solid black",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}>
                    <div style={{ transform: "skewX(10deg)", fontSize: "0.8rem" }}>BUILD MODE (Q)</div>
                    {isBuildMode && (
                        <div style={{ transform: "skewX(10deg)", fontSize: "1.2rem", color: "white" }}>
                            {selectedStructure.toUpperCase()}
                        </div>
                    )}
                </div>
            </div>

            {/* Controls Hint */}
            <div style={{ position: "absolute", right: 20, top: 100, textAlign: "right", fontSize: "0.8rem", opacity: 0.8 }}>
                <div>WASD - Move</div>
                <div>SHIFT - Sprint</div>
                <div>SPACE - Jump</div>
                <div>Q - Toggle Build</div>
                <div>1, 2, 3 - Wall, Floor, Ramp</div>
                <div>LMB - Shoot / Build</div>
            </div>
        </div>
    );
}
