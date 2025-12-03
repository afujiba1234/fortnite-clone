import { create } from "zustand";

type StructureType = "wall" | "floor" | "ramp";

interface GameState {
    isBuildMode: boolean;
    selectedStructure: StructureType;
    health: number;
    shield: number;
    toggleBuildMode: () => void;
    setStructure: (structure: StructureType) => void;
    takeDamage: (amount: number) => void;
    respawn: () => void;
}

export const useGameStore = create<GameState>((set) => ({
    isBuildMode: false,
    selectedStructure: "wall",
    health: 100,
    shield: 50,
    toggleBuildMode: () => {
        console.log('toggleBuildMode called');
        set((state) => {
            console.log('Current isBuildMode:', state.isBuildMode, '-> New:', !state.isBuildMode);
            return { isBuildMode: !state.isBuildMode };
        });
    },
    setStructure: (structure) => set({ selectedStructure: structure }),
    takeDamage: (amount) => set((state) => {
        let newShield = state.shield;
        let newHealth = state.health;

        if (newShield > 0) {
            newShield = Math.max(0, newShield - amount);
            const overflow = amount - state.shield;
            if (overflow > 0) {
                newHealth = Math.max(0, newHealth - overflow);
            }
        } else {
            newHealth = Math.max(0, newHealth - amount);
        }

        console.log(`Took ${amount} damage. Health: ${newHealth}, Shield: ${newShield}`);
        return { health: newHealth, shield: newShield };
    }),
    respawn: () => set({ health: 100, shield: 50 }),
}));
