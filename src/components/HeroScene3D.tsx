"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroScene3DProps {
  reducedMotion: boolean;
}

function StudioDustMotes({ reducedMotion }: HeroScene3DProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, count } = useMemo(() => {
    const total = 48;
    const arr = new Float32Array(total * 3);
    for (let i = 0; i < total; i++) {
      // Deterministic organic distribution across the room atmosphere
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      arr[i * 3] = (rx - 0.5) * 11;
      arr[i * 3 + 1] = (ry - 0.5) * 5.5;
      arr[i * 3 + 2] = (rz - 0.5) * 3;
    }
    return { positions: arr, count: total };
  }, []);

  useFrame((state) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = Math.sin(t * 0.08) * 0.04;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#93C5FD"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene3D({ reducedMotion }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="pointer-events-none h-full w-full"
    >
      <StudioDustMotes reducedMotion={reducedMotion} />
    </Canvas>
  );
}
