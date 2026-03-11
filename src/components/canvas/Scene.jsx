import React, { useRef, useEffect } from 'react';
import { useSpaceStore } from '../../store/useSpaceStore';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { EffectComposer, Bloom, Noise, SMAA } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { Starfield } from './Starfield';
import { planetsData } from '../../data/planetsData';
import { OrbitControls } from '@react-three/drei';

export const Scene = () => {
  const { focusedPlanet, isFreeRoam } = useSpaceStore();
  const { camera, controls } = useThree();
  const controlsRef = useRef();

  // GSAP Camera Transition for click-to-focus
  useEffect(() => {
    if (focusedPlanet && focusedPlanet.mesh) {
      const p = focusedPlanet.mesh.position;
      const r = focusedPlanet.data.radius;
      
      // Calculate a good viewing distance based on planet radius
      const targetPos = {
        x: p.x + r * 3,
        y: p.y + r,
        z: p.z + r * 3
      };
      
      gsap.to(camera.position, {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration: 2,
        ease: "power3.inOut"
      });
      
      if (controlsRef.current) {
        gsap.to(controlsRef.current.target, {
          x: p.x,
          y: p.y,
          z: p.z,
          duration: 2,
          ease: "power3.inOut"
        });
      }
    } else {
      // Return to solar system overview
      gsap.to(camera.position, {
        x: 0,
        y: 100,
        z: 150,
        duration: 2,
        ease: "power3.inOut"
      });
      if (controlsRef.current) {
        gsap.to(controlsRef.current.target, {
          x: 0,
          y: 0,
          z: 0,
          duration: 2,
          ease: "power3.inOut"
        });
      }
    }
  }, [focusedPlanet, camera]);

  return (
    <>
      <color attach="background" args={['#020205']} />
      
      <OrbitControls 
        ref={controlsRef} 
        enablePan={true}
        enableZoom={true}
        maxDistance={400}
        minDistance={5}
        enabled={isFreeRoam}
      />

      <Starfield />
      <Sun />
      
      {planetsData.map((data, index) => (
        <Planet 
          key={index} 
          data={data} 
          onClick={(planetData, mesh) => useSpaceStore.getState().setFocusedPlanet({ data: planetData, mesh })}
        />
      ))}

      {/* Cinematic Post-Processing */}
      <EffectComposer multisampling={0}>
        <Bloom 
          intensity={1.5} 
          luminanceThreshold={0.2} 
          luminanceSmoothing={0.9} 
          blendFunction={BlendFunction.SCREEN} 
        />
        <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
        <SMAA />
      </EffectComposer>
    </>
  );
};
