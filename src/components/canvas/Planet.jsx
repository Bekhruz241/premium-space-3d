import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpaceStore } from '../../store/useSpaceStore';
import { Text } from '@react-three/drei';

export const Planet = ({ data, onClick }) => {
  const meshRef = useRef();
  const orbitRef = useRef();
  const { timeScale, focusedPlanet } = useSpaceStore();

  const textureUrl = data.textureUrl || `https://www.solarsystemscope.com/textures/download/8k_${data.name.toLowerCase()}.jpg`;
  // Fallback textures or colors will be used if 8k fails, but assuming a WOW effect, we'd load proper textures.
  // For safety, we will use a basic shader/material if texture is missing, but let's just use standard mesh with color for now, and try to load a texture mapped to the sphere.
  
  // We'll use simple math for orbit
  useFrame((state, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += data.speed * timeScale * delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.05 * timeScale * delta; // Planet self rotation
    }
  });

  const isFocused = focusedPlanet?.name === data.name;

  return (
    <group ref={orbitRef}>
      <mesh 
        ref={meshRef} 
        position={[data.distance, 0, 0]} 
        onClick={(e) => {
          e.stopPropagation();
          onClick(data, meshRef.current);
        }}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <sphereGeometry args={[data.radius, 64, 64]} />
        <meshStandardMaterial color={data.color} metalness={0.2} roughness={0.8} />
        
        {/* Saturn Rings */}
        {data.hasRings && (
          <mesh rotation={[Math.PI / 2 + 0.3, 0, 0]}>
            <ringGeometry args={[data.radius * 1.4, data.radius * 2.2, 64]} />
            <meshBasicMaterial color="#d8c5a3" side={2} transparent opacity={0.6} />
          </mesh>
        )}
        
        {/* Name Label */}
        {(!focusedPlanet || isFocused) && (
          <Text
            position={[0, data.radius + 0.8, 0]}
            fontSize={0.8}
            color="white"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.05}
            outlineColor="#000"
          >
            {data.name}
          </Text>
        )}
      </mesh>
      
      {/* Orbit path visible */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[data.distance - 0.05, data.distance + 0.05, 128]} />
        <meshBasicMaterial color="white" transparent opacity={0.1} side={2} />
      </mesh>
    </group>
  );
};
