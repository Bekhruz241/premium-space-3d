import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export const Sun = () => {
  const sunRef = useRef();

  useFrame((state, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      {/* Main light source for the solar system */}
      <pointLight position={[0, 0, 0]} intensity={150} color="#ffddaa" distance={500} decay={1.5} />
      <ambientLight intensity={0.05} />
      
      <mesh ref={sunRef}>
        <sphereGeometry args={[5, 64, 64]} />
        <meshBasicMaterial color="#ffcc00" />
      </mesh>
      
      {/* Sun Glow/Corona */}
      <mesh>
        <sphereGeometry args={[5.2, 64, 64]} />
        <meshBasicMaterial color="#ff5500" transparent opacity={0.4} blending={2} /> {/* Blending additive */}
      </mesh>
      <mesh>
        <sphereGeometry args={[6, 32, 32]} />
        <meshBasicMaterial color="#ffaa00" transparent opacity={0.1} blending={2} />
      </mesh>
    </group>
  );
};
