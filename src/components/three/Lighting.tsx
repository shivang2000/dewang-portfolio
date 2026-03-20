"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Lighting() {
  const directionalRef = useRef<THREE.DirectionalLight>(null);
  const pointRef = useRef<THREE.PointLight>(null);

  // Slowly pulse the point light for a subtle living effect
  useFrame(({ clock }) => {
    if (pointRef.current) {
      pointRef.current.intensity =
        1.5 + Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    }
  });

  return (
    <>
      {/* Main warm gold directional light */}
      <directionalLight
        ref={directionalRef}
        color="#d4a853"
        intensity={2}
        position={[-2, 4, 5]}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Fill light from opposite side */}
      <directionalLight
        color="#f5e6c8"
        intensity={0.5}
        position={[3, 2, -3]}
      />

      {/* Point light for accent glow */}
      <pointLight
        ref={pointRef}
        color="#d4a853"
        intensity={1.5}
        distance={15}
        decay={2}
        position={[0, 3, 2]}
      />

      {/* Subtle ambient to prevent complete darkness */}
      <ambientLight color="#0a0b14" intensity={0.3} />
    </>
  );
}
