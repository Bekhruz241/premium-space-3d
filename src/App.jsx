import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './components/canvas/Scene';
import { Loader } from './components/canvas/Loader';
import { HUD } from './components/ui/HUD';
import { Controls } from './components/ui/Controls';
import { AudioPlayer } from './components/ui/AudioPlayer';

function App() {
  return (
    <div className="w-screen h-screen bg-space-900 overflow-hidden relative font-sans">
      <HUD />
      <Controls />
      <AudioPlayer />
      
      <div className="absolute inset-0 z-0 select-none">
        <Canvas 
          camera={{ position: [0, 100, 150], fov: 45 }}
          gl={{ antialias: false, powerPreference: "high-performance" }}
          dpr={[1, 2]}
        >
          <Suspense fallback={<Loader />}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}

export default App;
