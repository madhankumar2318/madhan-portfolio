"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";

interface HeroScene3DProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

const CODE_LINES = [
  { indent: 0, tokens: [{ text: "@RestController", color: "#9270FF" }] },
  {
    indent: 0,
    tokens: [
      { text: "public class ", color: "#9270FF" },
      { text: "AiKnowledgeController", color: "#4C8DFF" },
      { text: " {", color: "#E2E8F0" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "private final ", color: "#9270FF" },
      { text: "RagPipeline ", color: "#6EE7B7" },
      { text: "rag;", color: "#E2E8F0" },
    ],
  },
  { indent: 0, tokens: [] },
  {
    indent: 1,
    tokens: [
      { text: "@PostMapping", color: "#9270FF" },
      { text: "(\"/api/query\")", color: "#93C5FD" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "public ", color: "#9270FF" },
      { text: "Flux<Token> ", color: "#4C8DFF" },
      { text: "stream(", color: "#E2E8F0" },
      { text: "Prompt q", color: "#6EE7B7" },
      { text: ") {", color: "#E2E8F0" },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: "var ", color: "#9270FF" },
      { text: "ctx = rag.retrieve(q);", color: "#E2E8F0" },
    ],
  },
  {
    indent: 2,
    tokens: [
      { text: "return ", color: "#9270FF" },
      { text: "llm.generateStream(ctx);", color: "#4C8DFF" },
    ],
  },
  { indent: 1, tokens: [{ text: "}", color: "#E2E8F0" }] },
  { indent: 0, tokens: [{ text: "}", color: "#E2E8F0" }] },
];

function drawCodeScreen(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cursorVisible: boolean,
  activeLine: number
) {
  // Deep dark IDE background
  ctx.fillStyle = "#070B14";
  ctx.fillRect(0, 0, width, height);

  // Subtle top title bar
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, 0, width, 52);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 51, width, 1.5);

  // Window control dots
  const dotColors = ["#ef4444", "#f59e0b", "#10b981"];
  dotColors.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(32 + idx * 24, 26, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // File tab
  ctx.fillStyle = "#1E293B";
  ctx.fillRect(126, 10, 280, 42);
  ctx.fillStyle = "#4C8DFF";
  ctx.fillRect(126, 10, 280, 3);
  ctx.font = "600 17px monospace";
  ctx.fillStyle = "#F1F5F9";
  ctx.fillText("AiKnowledgeController.java", 148, 37);

  // Left minimal file explorer sidebar
  ctx.fillStyle = "#0A101D";
  ctx.fillRect(0, 52, 172, height - 52);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fillRect(171, 52, 1.5, height - 52);

  const files = [
    "src/main/java",
    "  RagPipeline.java",
    "  AiController.java",
    "  VectorStore.java",
    "  SecurityCfg.java",
    "application.yml",
    "Dockerfile",
  ];
  ctx.font = "500 14px monospace";
  files.forEach((file, idx) => {
    if (idx === 2) {
      ctx.fillStyle = "rgba(76, 141, 255, 0.18)";
      ctx.fillRect(8, 72 + idx * 32, 154, 26);
      ctx.fillStyle = "#93C5FD";
    } else {
      ctx.fillStyle = idx === 0 ? "#9CA8B8" : "#64748B";
    }
    ctx.fillText(file, 16, 90 + idx * 32);
  });

  // Code editor area
  const codeStartX = 196;
  const codeStartY = 98;
  const lineHeight = 39;
  ctx.font = "500 20px monospace";

  CODE_LINES.forEach((line, rowIdx) => {
    const y = codeStartY + rowIdx * lineHeight;

    if (rowIdx === activeLine) {
      ctx.fillStyle = "rgba(76, 141, 255, 0.09)";
      ctx.fillRect(178, y - 24, width - 188, 32);
    }

    ctx.fillStyle = "#475569";
    ctx.fillText(String(rowIdx + 1).padStart(2, " "), codeStartX, y);

    let cursorX = codeStartX + 46 + line.indent * 28;
    line.tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, cursorX, y);
      cursorX += ctx.measureText(tok.text).width;
    });

    if (rowIdx === activeLine && cursorVisible) {
      ctx.fillStyle = "#4C8DFF";
      ctx.fillRect(cursorX + 4, y - 19, 3.5, 24);
    }
  });

  // Status bar at bottom
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, height - 36, width, 36);
  ctx.fillStyle = "#4C8DFF";
  ctx.fillRect(0, height - 36, 118, 36);
  ctx.font = "700 14px monospace";
  ctx.fillStyle = "#080B12";
  ctx.fillText("SPRING AI", 18, height - 13);
  ctx.fillStyle = "#9CA8B8";
  ctx.fillText("Java 21  ·  UTF-8  ·  RAG Ready", 138, height - 13);
}

function LaptopModel({ reducedMotion }: { reducedMotion: boolean }) {
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const screenResourcesRef = useRef<{
    canvas: HTMLCanvasElement;
    texture: THREE.CanvasTexture;
  } | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      drawCodeScreen(ctx, canvas.width, canvas.height, true, 7);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;

    screenResourcesRef.current = { canvas, texture };
    if (screenMatRef.current) {
      screenMatRef.current.map = texture;
      screenMatRef.current.needsUpdate = true;
    }

    return () => {
      texture.dispose();
      screenResourcesRef.current = null;
    };
  }, []);

  const blinkStateRef = useRef({ elapsed: 0, cursor: true, activeLine: 7 });

  useFrame((_, delta) => {
    if (reducedMotion) return;
    blinkStateRef.current.elapsed += delta;
    if (blinkStateRef.current.elapsed >= 0.55) {
      blinkStateRef.current.elapsed = 0;
      blinkStateRef.current.cursor = !blinkStateRef.current.cursor;
      const res = screenResourcesRef.current;
      if (!res) return;
      const ctx = res.canvas.getContext("2d");
      if (ctx) {
        drawCodeScreen(
          ctx,
          res.canvas.width,
          res.canvas.height,
          blinkStateRef.current.cursor,
          blinkStateRef.current.activeLine
        );
        res.texture.needsUpdate = true;
      }
    }
  });

  const keyPositions = useMemo(() => {
    const keys: [number, number][] = [];
    const rows = 5;
    const cols = 13;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 4 && c >= 4 && c <= 8) continue;
        const x = -0.6 + c * 0.1;
        const z = -0.34 + r * 0.105;
        keys.push([x, z]);
      }
    }
    return keys;
  }, []);

  return (
    <group position={[-0.56, 0.048, 0.08]} rotation={[0, 0.22, 0]}>
      {/* Aluminum Unibody Base */}
      <RoundedBox
        args={[1.66, 0.056, 1.14]}
        radius={0.024}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#242e42"
          metalness={0.85}
          roughness={0.26}
        />
      </RoundedBox>

      {/* Recessed Keyboard Well */}
      <RoundedBox
        args={[1.4, 0.012, 0.58]}
        radius={0.006}
        position={[0, 0.026, -0.14]}
      >
        <meshStandardMaterial color="#0b101b" roughness={0.65} metalness={0.25} />
      </RoundedBox>

      {/* Keycaps */}
      {keyPositions.map(([x, z], idx) => (
        <RoundedBox
          key={idx}
          args={[0.078, 0.014, 0.078]}
          radius={0.003}
          position={[x, 0.035, z]}
        >
          <meshStandardMaterial
            color="#111827"
            roughness={0.45}
            metalness={0.2}
          />
        </RoundedBox>
      ))}

      {/* Spacebar */}
      <RoundedBox
        args={[0.46, 0.014, 0.078]}
        radius={0.003}
        position={[0, 0.035, 0.08]}
      >
        <meshStandardMaterial color="#111827" roughness={0.45} metalness={0.2} />
      </RoundedBox>

      {/* Glass Trackpad */}
      <RoundedBox
        args={[0.56, 0.008, 0.34]}
        radius={0.004}
        position={[0, 0.028, 0.33]}
      >
        <meshStandardMaterial
          color="#1a2438"
          metalness={0.55}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Hinge Barrel */}
      <mesh position={[0, 0.032, -0.54]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 1.24, 16]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.88}
          roughness={0.25}
        />
      </mesh>

      {/* Hinged Lid + Screen */}
      <group position={[0, 0.036, -0.54]} rotation={[-0.3, 0, 0]}>
        <group position={[0, 0.53, 0]}>
          {/* Outer Anodized Aluminum Lid */}
          <RoundedBox
            args={[1.66, 1.06, 0.034]}
            radius={0.016}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial
              color="#242e42"
              metalness={0.85}
              roughness={0.26}
            />
          </RoundedBox>

          {/* Thin Flat Inlay Emblem Strictly on Back Face (never pokes through) */}
          <mesh position={[0, 0, -0.019]} scale={[1, 1, 0.05]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color="#4C8DFF"
              emissive="#4C8DFF"
              emissiveIntensity={0.45}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {/* Glossy Display Bezel */}
          <RoundedBox
            args={[1.58, 0.99, 0.008]}
            radius={0.01}
            position={[0, 0, 0.015]}
          >
            <meshStandardMaterial
              color="#05080f"
              metalness={0.35}
              roughness={0.18}
            />
          </RoundedBox>

          {/* Top Bezel Webcam Lens */}
          <mesh position={[0, 0.47, 0.02]}>
            <circleGeometry args={[0.01, 16]} />
            <meshStandardMaterial color="#1e293b" roughness={0.2} />
          </mesh>

          {/* Live Illuminated Code Display */}
          <mesh position={[0, 0, 0.021]}>
            <planeGeometry args={[1.48, 0.89]} />
            <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
          </mesh>

          {/* Soft Ambient Screen Glow onto Keyboard */}
          <pointLight
            position={[0, 0.05, 0.45]}
            intensity={0.55}
            distance={1.8}
            color="#4C8DFF"
          />
        </group>
      </group>
    </group>
  );
}

interface BookSpec {
  width: number;
  height: number;
  depth: number;
  coverColor: string;
  accentColor: string;
  rotY: number;
  offsetX: number;
  offsetZ: number;
}

function BookStack() {
  const books: BookSpec[] = [
    {
      width: 0.9,
      height: 0.135,
      depth: 1.18,
      coverColor: "#141f36",
      accentColor: "#4C8DFF",
      rotY: -0.18,
      offsetX: 0,
      offsetZ: 0,
    },
    {
      width: 0.84,
      height: 0.12,
      depth: 1.1,
      coverColor: "#1e223b",
      accentColor: "#9270FF",
      rotY: -0.05,
      offsetX: 0.015,
      offsetZ: -0.015,
    },
    {
      width: 0.78,
      height: 0.105,
      depth: 1.02,
      coverColor: "#121b2b",
      accentColor: "#4C8DFF",
      rotY: -0.25,
      offsetX: -0.01,
      offsetZ: 0.01,
    },
  ];

  let cumulativeY = 0;

  return (
    <group position={[0.92, 0.02, -0.04]}>
      {books.map((book, idx) => {
        const centerY = cumulativeY + book.height / 2;
        cumulativeY += book.height;
        const pageH = book.height - 0.028;

        return (
          <group
            key={idx}
            position={[book.offsetX, centerY, book.offsetZ]}
            rotation={[0, book.rotY, 0]}
          >
            {/* Bottom Hardcover Board */}
            <RoundedBox
              args={[book.width, 0.016, book.depth]}
              radius={0.004}
              position={[0, -book.height / 2 + 0.008, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color={book.coverColor}
                roughness={0.58}
                metalness={0.14}
              />
            </RoundedBox>

            {/* Top Hardcover Board */}
            <RoundedBox
              args={[book.width, 0.016, book.depth]}
              radius={0.004}
              position={[0, book.height / 2 - 0.008, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color={book.coverColor}
                roughness={0.58}
                metalness={0.14}
              />
            </RoundedBox>

            {/* Spine */}
            <RoundedBox
              args={[0.028, book.height, book.depth]}
              radius={0.008}
              position={[-book.width / 2 + 0.012, 0, 0]}
              castShadow
            >
              <meshStandardMaterial
                color={book.coverColor}
                roughness={0.52}
                metalness={0.18}
              />
            </RoundedBox>

            {/* Metallic Foil Spine Band */}
            <mesh position={[-book.width / 2 - 0.001, 0, 0]}>
              <boxGeometry
                args={[0.006, book.height * 0.68, book.depth * 0.14]}
              />
              <meshStandardMaterial
                color={book.accentColor}
                emissive={book.accentColor}
                emissiveIntensity={0.28}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>

            {/* Recessed Paper Block */}
            <mesh position={[0.018, 0, 0]} castShadow receiveShadow>
              <boxGeometry
                args={[book.width - 0.05, pageH, book.depth - 0.04]}
              />
              <meshStandardMaterial color="#d8dee9" roughness={0.9} />
            </mesh>

            {/* Ribbon Bookmark on Top Book */}
            {idx === books.length - 1 && (
              <mesh
                position={[0.14, -0.01, book.depth / 2 + 0.03]}
                rotation={[0.25, 0, 0]}
              >
                <boxGeometry args={[0.035, 0.006, 0.1]} />
                <meshStandardMaterial
                  color="#4C8DFF"
                  emissive="#4C8DFF"
                  emissiveIntensity={0.25}
                  roughness={0.4}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function AiHologramAccent({ reducedMotion }: { reducedMotion: boolean }) {
  const prismRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (prismRef.current) {
      prismRef.current.rotation.y += dt * 0.45;
      prismRef.current.rotation.x += dt * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.3;
    }
  });

  return (
    <group position={[0.92, 0.72, -0.04]}>
      <mesh ref={prismRef}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshPhysicalMaterial
          color="#dbeafe"
          transmission={0.88}
          transparent
          roughness={0.08}
          ior={1.52}
          thickness={0.7}
          clearcoat={1}
          attenuationColor="#4C8DFF"
          attenuationDistance={1.5}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[0.24, 0.007, 16, 64]} />
        <meshStandardMaterial
          color="#9270FF"
          emissive="#9270FF"
          emissiveIntensity={0.5}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function DeveloperWorkstation({ isMobile, reducedMotion }: HeroScene3DProps) {
  const particlePositions = useMemo(() => {
    const count = isMobile ? 18 : 40;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 2.1;
      const radius = 1.9 + (i % 4) * 0.24;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = ((i % 7) - 3) * 0.28 + 0.2;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65;
    }
    return positions;
  }, [isMobile]);

  const scale = isMobile ? 0.82 : 0.96;

  return (
    <group scale={scale} position={[0, -0.22, 0]}>
      {/* Matte Satin Obsidian Desk Platform (stationary, cursor-locked) */}
      <RoundedBox
        args={[3.1, 0.085, 1.9]}
        radius={0.04}
        smoothness={4}
        position={[0, -0.022, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          color="#0d1424"
          metalness={0.42}
          roughness={0.52}
        />
      </RoundedBox>

      {/* Subtle Electric Blue Rim Accent Under Desk */}
      <RoundedBox
        args={[3.04, 0.012, 1.84]}
        radius={0.006}
        position={[0, -0.062, 0]}
      >
        <meshStandardMaterial
          color="#4C8DFF"
          emissive="#4C8DFF"
          emissiveIntensity={0.22}
          metalness={0.75}
          roughness={0.28}
        />
      </RoundedBox>

      <LaptopModel reducedMotion={reducedMotion} />
      <BookStack />
      <AiHologramAccent reducedMotion={reducedMotion} />

      {/* Subtle Spatial Micro-Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.022 : 0.018}
          color="#9CA8B8"
          transparent
          opacity={0.32}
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
      camera={{ position: [1.15, 1.48, 4.75], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.5}
        color="#f5f7fa"
      />
      <pointLight position={[-3.2, 2.4, 2.2]} intensity={2.2} color="#4C8DFF" />
      <pointLight position={[3.2, 1.8, -1.8]} intensity={1.9} color="#9270FF" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={2.4}
            color="#4C8DFF"
            scale={4}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#9270FF"
            scale={[6, 2, 1]}
            position={[-4, 1, 2]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#F5F7FA"
            scale={5}
            position={[4, 3, 3]}
          />
        </group>
      </Environment>

      <DeveloperWorkstation
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <ContactShadows
        position={[0, -0.52, 0]}
        opacity={0.45}
        scale={6.5}
        blur={2.2}
        far={3}
        color="#04060b"
      />

      <OrbitControls
        target={[0.04, 0.04, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
}
