"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Placeholder 3D scene shown when no character model is available.
 * Displays animated geometric shapes with the gold finance theme.
 */
export default function PlaceholderCharacter() {
  const groupRef = useRef<THREE.Group>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      // Subtle mouse-follow
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.3,
        0.02
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.y * 0.15,
        0.02
      );
    }

    if (octaRef.current) {
      octaRef.current.rotation.y = t * 0.3;
      octaRef.current.rotation.z = t * 0.15;
      octaRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.4;
      ring1Ref.current.rotation.z = t * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.3;
      ring2Ref.current.rotation.x = t * -0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central octahedron */}
      <mesh ref={octaRef}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#d4a853"
          metalness={0.8}
          roughness={0.2}
          wireframe={false}
        />
      </mesh>

      {/* Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.6, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#f5e6c8"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Ring 2 */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.0, 0.01, 16, 100]} />
        <meshStandardMaterial
          color="#b8860b"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <FloatingDot key={i} index={i} />
      ))}
    </group>
  );
}

function FloatingDot({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / 20) * Math.PI * 2;
  const radius = 2.5 + Math.random() * 1.5;
  const speed = 0.2 + Math.random() * 0.3;
  const yOffset = (Math.random() - 0.5) * 2;

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime() * speed;
      ref.current.position.x = Math.cos(angle + t) * radius;
      ref.current.position.z = Math.sin(angle + t) * radius;
      ref.current.position.y = yOffset + Math.sin(t * 2) * 0.3;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshStandardMaterial
        color="#d4a853"
        emissive="#d4a853"
        emissiveIntensity={2}
      />
    </mesh>
  );
}
