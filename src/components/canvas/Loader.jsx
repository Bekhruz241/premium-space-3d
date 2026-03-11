import React from 'react';
import { useProgress, Html } from '@react-three/drei';

export const Loader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="relative w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-blue-500 loader-glow transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-white/70 font-mono tracking-widest text-sm uppercase">
          Initializing Universe... {Math.round(progress)}%
        </div>
      </div>
    </Html>
  );
};
