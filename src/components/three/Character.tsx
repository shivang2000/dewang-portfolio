"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

interface CharacterProps {
  modelPath: string;
  onLoaded?: () => void;
}

export default function Character({ modelPath, onLoaded }: CharacterProps) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelPath);
  const { actions, mixer } = useAnimations(animations, group);
  const { mouse } = useThree();

  const [headBone, setHeadBone] = useState<THREE.Object3D | null>(null);

  // Setup character on load
  useEffect(() => {
    if (!scene) return;

    // Find head bone (common names across different models)
    const headNames = ["spine006", "Head", "head", "mixamorigHead", "Bip01_Head"];
    for (const name of headNames) {
      const bone = scene.getObjectByName(name);
      if (bone) {
        setHeadBone(bone);
        break;
      }
    }

    // Apply gold-tinted materials to match finance theme
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = true;
      }
    });

    // Play first available animation (idle/intro)
    const animationNames = Object.keys(actions);
    if (animationNames.length > 0) {
      const firstAction = actions[animationNames[0]];
      firstAction?.play();
    }

    onLoaded?.();
  }, [scene, actions, onLoaded]);

  // Mouse tracking for head rotation
  useFrame(() => {
    if (headBone) {
      // Lerp head rotation toward mouse position
      const targetRotationX = mouse.y * 0.15;
      const targetRotationY = mouse.x * 0.25;

      headBone.rotation.x = THREE.MathUtils.lerp(
        headBone.rotation.x,
        targetRotationX,
        0.05
      );
      headBone.rotation.y = THREE.MathUtils.lerp(
        headBone.rotation.y,
        targetRotationY,
        0.05
      );
    }

    // Update animation mixer
    if (mixer) {
      mixer.update(0.016); // ~60fps delta
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={1} position={[0, -1, 0]} />
    </group>
  );
}
