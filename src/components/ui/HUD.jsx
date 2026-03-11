import React from 'react';
import { useSpaceStore } from '../../store/useSpaceStore';
import { IoCloseCircleOutline } from "react-icons/io5";

export const HUD = () => {
  const { focusedPlanet, setFreeRoam } = useSpaceStore();

  if (!focusedPlanet) return null;

  const data = focusedPlanet.data;

  return (
    <div className="absolute top-0 right-0 h-full w-full md:w-1/3 p-6 pointer-events-none flex flex-col justify-center z-10 transition-opacity duration-1000">
      <div className="glass-panel p-8 rounded-2xl pointer-events-auto text-white flex flex-col gap-6 animate-fade-in-right relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ backgroundColor: data.color }} />
        
        <button 
          onClick={() => setFreeRoam(true)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <IoCloseCircleOutline size={28} />
        </button>

        <div>
          <h2 className="text-4xl font-bold tracking-wider mb-1" style={{ color: data.color }}>
            {data.name.toUpperCase()}
          </h2>
          <p className="text-sm tracking-widest text-gray-400 uppercase">{data.type}</p>
        </div>

        <div className="space-y-4 my-2">
          <div className="flex justify-between border-b border-white/10 pb-2">
            <span className="text-gray-400">Mass</span>
            <span className="font-medium">{data.mass}</span>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-2">
            <span className="text-gray-400">Gravity</span>
            <span className="font-medium">{data.gravity}</span>
          </div>
        </div>

        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
          <h4 className="text-xs uppercase text-gray-400 mb-2">Fun Fact</h4>
          <p className="text-sm leading-relaxed">{data.fact}</p>
        </div>

        <button 
          onClick={() => setFreeRoam(true)}
          className="mt-4 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all font-medium tracking-wide"
        >
          Return to Solar System
        </button>
      </div>
    </div>
  );
};
