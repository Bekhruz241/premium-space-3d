import { create } from 'zustand';

export const useSpaceStore = create((set) => ({
  focusedPlanet: null,
  orbitSpeed: 1,
  timeScale: 1,
  isFreeRoam: true,
  setFocusedPlanet: (planet) => set({ focusedPlanet: planet, isFreeRoam: planet === null }),
  setOrbitSpeed: (speed) => set({ orbitSpeed: speed }),
  setTimeScale: (scale) => set({ timeScale: scale }),
  setFreeRoam: (roam) => set({ isFreeRoam: roam, focusedPlanet: null }),
}));
