"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Lighting from "./Lighting";
import PlaceholderCharacter from "./PlaceholderCharacter";

interface CharacterSceneProps {
  className?: string;
}

export default function CharacterScene({ className }: CharacterSceneProps) {
  const [hasModel, setHasModel] = useState(false);

  // Check if a character model exists
  useEffect(() => {
    fetch("/models/character.glb", { method: "HEAD" })
      .then((res) => {
        if (res.ok) setHasModel(true);
      })
      .catch(() => {
        // No model available, use placeholder
      });
  }, []);

  return (
    <div className={className}>
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 35,
          near: 0.1,
          far: 100,
        }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: 4, // ACESFilmicToneMapping
          toneMappingExposure: 1,
        }}
        dpr={[1, 2]}
      >
        <Lighting />
        <Suspense fallback={null}>
          {hasModel ? (
            // Dynamic import for character when model exists
            <CharacterLoader />
          ) : (
            <PlaceholderCharacter />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}

function CharacterLoader() {
  const [CharacterComponent, setCharacterComponent] = useState<React.ComponentType<{
    modelPath: string;
  }> | null>(null);

  useEffect(() => {
    import("./Character").then((mod) => {
      setCharacterComponent(() => mod.default);
    });
  }, []);

  if (!CharacterComponent) return null;
  return <CharacterComponent modelPath="/models/character.glb" />;
}
