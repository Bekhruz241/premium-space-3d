import React from 'react';
import { useSpaceStore } from '../../store/useSpaceStore';
import { TbTachometer } from "react-icons/tb";

export const Controls = () => {
  const { timeScale, setTimeScale, isFreeRoam } = useSpaceStore();

  if (!isFreeRoam) return null;

  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
      <div className="glass-panel px-6 py-4 rounded-full flex items-center gap-6">
        <div className="flex items-center gap-2 text-white/70">
          <TbTachometer size={20} />
          <span className="text-sm font-medium tracking-wide">TIME SCALE</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="5" 
          step="0.1" 
          value={timeScale}
          onChange={(e) => setTimeScale(parseFloat(e.target.value))}
          className="w-48 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
        />
        
        <span className="text-white font-mono w-8 text-right">{timeScale.toFixed(1)}x</span>
      </div>
    </div>
  );
};
