"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";

interface HeroScene3DProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function KineticSculpture({ isMobile, reducedMotion }: HeroScene3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);
  const interactiveLightRef = useRef<THREE.PointLight>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 28 : 64;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2 * 2.4;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const radius = 2.15 + (i % 5) * 0.22;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.8;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current && !isMobile) {
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.28;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        dt * 3
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        dt * 3
      );

      if (interactiveLightRef.current) {
        interactiveLightRef.current.position.x = THREE.MathUtils.lerp(
          interactiveLightRef.current.position.x,
          state.pointer.x * 3.2,
          dt * 4
        );
        interactiveLightRef.current.position.y = THREE.MathUtils.lerp(
          interactiveLightRef.current.position.y,
          state.pointer.y * 2.4,
          dt * 4
        );
      }
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.15;
    }
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y -= dt * 0.35;
      nucleusRef.current.rotation.z += dt * 0.18;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.25) * 0.08;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.18;
      midRingRef.current.rotation.z = -Math.PI / 4 + Math.cos(t * 0.22) * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.24;
    }
  });

  const scale = isMobile ? 0.86 : 1;

  return (
    <group ref={rootRef} scale={scale}>
      {!isMobile && (
        <pointLight
          ref={interactiveLightRef}
          position={[0, 0, 2.8]}
          intensity={1.8}
          distance={7}
          color="#4C8DFF"
        />
      )}
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.22}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Translucent Glass Crystalline Core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#dbeafe"
            transmission={0.9}
            opacity={1}
            transparent
            roughness={0.08}
            metalness={0.05}
            ior={1.52}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.06}
            attenuationColor="#4C8DFF"
            attenuationDistance={2.2}
          />
        </mesh>

        {/* Inner Machined Metallic & Violet Nucleus */}
        <mesh ref={nucleusRef}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#9270FF"
            emissive="#4C8DFF"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.2}
            wireframe
          />
        </mesh>

        {/* Outer Brushed Titanium Gimbal Ring */}
        <mesh
          ref={outerRingRef}
          rotation={[Math.PI / 3, 0.2, 0]}
          castShadow
        >
          <torusGeometry args={[1.55, 0.032, 24, 96]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.94}
            roughness={0.18}
          />
        </mesh>

        {/* Middle Dark Obsidian Metallic Ring */}
        <mesh
          ref={midRingRef}
          rotation={[-Math.PI / 4, 0.4, 0]}
          castShadow
        >
          <torusGeometry args={[1.32, 0.044, 24, 96]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>

        {/* Inner Electric Blue Accent Ring */}
        <mesh ref={innerRingRef} rotation={[0.5, -0.5, 0]}>
          <torusGeometry args={[1.12, 0.018, 20, 84]} />
          <meshStandardMaterial
            color="#4C8DFF"
            emissive="#4C8DFF"
            emissiveIntensity={0.45}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>

        {/* Orbital Metallic Nodes */}
        <group rotation={[Math.PI / 3, 0.2, 0]}>
          <mesh position={[1.55, 0, 0]}>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshStandardMaterial
              color="#4C8DFF"
              emissive="#4C8DFF"
              emissiveIntensity={0.5}
              metalness={0.85}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[-1.55, 0, 0]}>
            <sphereGeometry args={[0.065, 24, 24]} />
            <meshStandardMaterial
              color="#9270FF"
              emissive="#9270FF"
              emissiveIntensity={0.5}
              metalness={0.85}
              roughness={0.15}
            />
          </mesh>
        </group>
      </Float>

      {/* Subtle Spatial Micro-Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.028 : 0.024}
          color="#9CA8B8"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroScene3D({
  isMobile,
  reducedMotion,
}: HeroScene3DProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0.2, 4.9], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.6}
        color="#f5f7fa"
      />
      <pointLight position={[-3.5, 2.2, 2.5]} intensity={3.2} color="#4C8DFF" />
      <pointLight position={[3.5, -2.2, 2]} intensity={2.6} color="#9270FF" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={3}
            color="#4C8DFF"
            scale={4}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#9270FF"
            scale={[6, 2, 1]}
            position={[-4, -2, 2]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#F5F7FA"
            scale={5}
            position={[4, 2, 3]}
          />
        </group>
      </Environment>

      <KineticSculpture isMobile={isMobile} reducedMotion={reducedMotion} />

      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={0.35}
        scale={7}
        blur={2.6}
        far={4}
        color="#04060b"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </Canvas>
  );
}
