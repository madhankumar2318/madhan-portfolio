"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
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
  ctx.fillRect(0, 0, width, 40);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 39, width, 1);

  // Window control dots
  const dotColors = ["#ef4444", "#f59e0b", "#10b981"];
  dotColors.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(24 + idx * 18, 20, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // File tab
  ctx.fillStyle = "#1E293B";
  ctx.fillRect(96, 8, 210, 32);
  ctx.fillStyle = "#4C8DFF";
  ctx.fillRect(96, 8, 210, 2);
  ctx.font = "500 13px monospace";
  ctx.fillStyle = "#E2E8F0";
  ctx.fillText("AiKnowledgeController.java", 112, 29);

  // Left minimal file explorer sidebar
  ctx.fillStyle = "#0A101D";
  ctx.fillRect(0, 40, 128, height - 40);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fillRect(127, 40, 1, height - 40);

  const files = [
    "src/main/java",
    "  RagPipeline.java",
    "  AiController.java",
    "  VectorStore.java",
    "  SecurityCfg.java",
    "application.yml",
    "Dockerfile",
  ];
  ctx.font = "500 11px monospace";
  files.forEach((file, idx) => {
    if (idx === 2) {
      ctx.fillStyle = "rgba(76, 141, 255, 0.16)";
      ctx.fillRect(6, 56 + idx * 24, 115, 20);
      ctx.fillStyle = "#93C5FD";
    } else {
      ctx.fillStyle = idx === 0 ? "#9CA8B8" : "#64748B";
    }
    ctx.fillText(file, 12, 70 + idx * 24);
  });

  // Code editor area
  const codeStartX = 148;
  const codeStartY = 74;
  const lineHeight = 29;
  ctx.font = "500 15px monospace";

  CODE_LINES.forEach((line, rowIdx) => {
    const y = codeStartY + rowIdx * lineHeight;

    // Active line subtle highlight
    if (rowIdx === activeLine) {
      ctx.fillStyle = "rgba(76, 141, 255, 0.09)";
      ctx.fillRect(132, y - 18, width - 140, 24);
    }

    // Line number
    ctx.fillStyle = "#475569";
    ctx.fillText(String(rowIdx + 1).padStart(2, " "), codeStartX, y);

    let cursorX = codeStartX + 34 + line.indent * 22;
    line.tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, cursorX, y);
      cursorX += ctx.measureText(tok.text).width;
    });

    if (rowIdx === activeLine && cursorVisible) {
      ctx.fillStyle = "#4C8DFF";
      ctx.fillRect(cursorX + 3, y - 14, 2.5, 18);
    }
  });

  // Subtle status bar at bottom
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, height - 28, width, 28);
  ctx.fillStyle = "#4C8DFF";
  ctx.fillRect(0, height - 28, 88, 28);
  ctx.font = "600 11px monospace";
  ctx.fillStyle = "#080B12";
  ctx.fillText("SPRING AI", 13, height - 10);
  ctx.fillStyle = "#9CA8B8";
  ctx.fillText("Java 21  ·  UTF-8  ·  RAG Ready", 104, height - 10);
}

function LaptopModel({ reducedMotion }: { reducedMotion: boolean }) {
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const screenResourcesRef = useRef<{
    canvas: HTMLCanvasElement;
    texture: THREE.CanvasTexture;
  } | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 480;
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

  // Keycap grid coordinates
  const keyPositions = useMemo(() => {
    const keys: [number, number][] = [];
    const rows = 5;
    const cols = 13;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Spacebar row simplification
        if (r === 4 && c >= 4 && c <= 8) continue;
        const x = -0.6 + c * 0.1;
        const z = -0.34 + r * 0.105;
        keys.push([x, z]);
      }
    }
    return keys;
  }, []);

  return (
    <group position={[-0.65, 0.053, 0.12]} rotation={[0, 0.28, 0]}>
      {/* Aluminum Unibody Base */}
      <RoundedBox
        args={[1.66, 0.055, 1.14]}
        radius={0.024}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1f2937"
          metalness={0.88}
          roughness={0.22}
        />
      </RoundedBox>

      {/* Subtle Keyboard Well */}
      <RoundedBox
        args={[1.4, 0.012, 0.58]}
        radius={0.006}
        position={[0, 0.026, -0.14]}
      >
        <meshStandardMaterial color="#0b101b" roughness={0.6} metalness={0.3} />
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
            roughness={0.4}
            metalness={0.25}
          />
        </RoundedBox>
      ))}

      {/* Spacebar */}
      <RoundedBox
        args={[0.46, 0.014, 0.078]}
        radius={0.003}
        position={[0, 0.035, 0.08]}
      >
        <meshStandardMaterial color="#111827" roughness={0.4} metalness={0.25} />
      </RoundedBox>

      {/* Glass Trackpad */}
      <RoundedBox
        args={[0.56, 0.008, 0.34]}
        radius={0.004}
        position={[0, 0.028, 0.33]}
      >
        <meshStandardMaterial
          color="#172033"
          metalness={0.65}
          roughness={0.18}
        />
      </RoundedBox>

      {/* Hinge */}
      <mesh position={[0, 0.032, -0.54]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.24, 16]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Hinged Lid + Screen */}
      <group position={[0, 0.035, -0.54]} rotation={[-0.32, 0, 0]}>
        <group position={[0, 0.53, 0]}>
          {/* Outer Anodized Aluminum Lid */}
          <RoundedBox
            args={[1.66, 1.06, 0.032]}
            radius={0.016}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial
              color="#1f2937"
              metalness={0.88}
              roughness={0.22}
            />
          </RoundedBox>

          {/* Back Emblem Accent (visible when orbited) */}
          <mesh position={[0, 0, -0.018]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color="#4C8DFF"
              emissive="#4C8DFF"
              emissiveIntensity={0.45}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Glossy Display Bezel */}
          <RoundedBox
            args={[1.58, 0.99, 0.008]}
            radius={0.01}
            position={[0, 0, 0.014]}
          >
            <meshStandardMaterial
              color="#05080f"
              metalness={0.4}
              roughness={0.15}
            />
          </RoundedBox>

          {/* Live Illuminated Code Display */}
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.48, 0.89]} />
            <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
          </mesh>

          {/* Soft Blue Screen Glow onto Keyboard */}
          <pointLight
            position={[0, -0.08, 0.55]}
            intensity={1.35}
            distance={2.6}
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
      width: 0.94,
      height: 0.14,
      depth: 1.24,
      coverColor: "#131c31",
      accentColor: "#4C8DFF",
      rotY: -0.18,
      offsetX: 0,
      offsetZ: 0,
    },
    {
      width: 0.88,
      height: 0.125,
      depth: 1.16,
      coverColor: "#1b1f36",
      accentColor: "#9270FF",
      rotY: -0.06,
      offsetX: 0.02,
      offsetZ: -0.02,
    },
    {
      width: 0.82,
      height: 0.11,
      depth: 1.08,
      coverColor: "#111927",
      accentColor: "#4C8DFF",
      rotY: -0.26,
      offsetX: -0.01,
      offsetZ: 0.01,
    },
  ];

  let cumulativeY = 0;

  return (
    <group position={[1.05, 0.025, -0.05]}>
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
                roughness={0.5}
                metalness={0.18}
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
                roughness={0.5}
                metalness={0.18}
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
                roughness={0.45}
                metalness={0.22}
              />
            </RoundedBox>

            {/* Metallic Foil Spine Band */}
            <mesh position={[-book.width / 2 - 0.001, 0, 0]}>
              <boxGeometry args={[0.006, book.height * 0.68, book.depth * 0.14]} />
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
              <meshStandardMaterial color="#d8dee9" roughness={0.88} />
            </mesh>

            {/* Ribbon Bookmark on Top Book */}
            {idx === books.length - 1 && (
              <mesh
                position={[0.14, -0.01, book.depth / 2 + 0.03]}
                rotation={[0.25, 0, 0]}
              >
                <boxGeometry args={[0.035, 0.006, 0.11]} />
                <meshStandardMaterial
                  color="#4C8DFF"
                  emissive="#4C8DFF"
                  emissiveIntensity={0.3}
                  roughness={0.35}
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
      prismRef.current.rotation.y += dt * 0.55;
      prismRef.current.rotation.x += dt * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.35;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.8}
      rotationIntensity={reducedMotion ? 0 : 0.15}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group position={[1.05, 0.76, -0.05]}>
        <mesh ref={prismRef}>
          <octahedronGeometry args={[0.16, 0]} />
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
          <torusGeometry args={[0.25, 0.007, 16, 64]} />
          <meshStandardMaterial
            color="#9270FF"
            emissive="#9270FF"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

function DeveloperWorkstation({ isMobile, reducedMotion }: HeroScene3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const interactiveLightRef = useRef<THREE.PointLight>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 22 : 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 2.1;
      const radius = 2.0 + (i % 4) * 0.25;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = ((i % 7) - 3) * 0.32 + 0.15;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65;
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);

    if (rootRef.current && !isMobile) {
      const targetX = state.pointer.y * 0.09;
      const targetY = state.pointer.x * 0.18;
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
          state.pointer.x * 3,
          dt * 4
        );
        interactiveLightRef.current.position.y = THREE.MathUtils.lerp(
          interactiveLightRef.current.position.y,
          1.4 + state.pointer.y * 1.2,
          dt * 4
        );
      }
    }
  });

  const scale = isMobile ? 0.84 : 1;

  return (
    <group ref={rootRef} scale={scale} position={[0, -0.34, 0]}>
      {!isMobile && (
        <pointLight
          ref={interactiveLightRef}
          position={[0, 1.4, 2.6]}
          intensity={1.5}
          distance={7}
          color="#4C8DFF"
        />
      )}

      <Float
        speed={reducedMotion ? 0 : 1.15}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.18}
      >
        {/* Minimalist Dark Glass & Slate Desk Platform */}
        <RoundedBox
          args={[3.55, 0.09, 2.1]}
          radius={0.04}
          smoothness={4}
          position={[0.1, -0.02, 0]}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial
            color="#0d1424"
            metalness={0.7}
            roughness={0.28}
          />
        </RoundedBox>

        {/* Subtle Electric Blue Rim Accent Under Desk */}
        <RoundedBox
          args={[3.5, 0.012, 2.05]}
          radius={0.006}
          position={[0.1, -0.062, 0]}
        >
          <meshStandardMaterial
            color="#4C8DFF"
            emissive="#4C8DFF"
            emissiveIntensity={0.25}
            metalness={0.8}
            roughness={0.2}
          />
        </RoundedBox>

        <LaptopModel reducedMotion={reducedMotion} />
        <BookStack />
        <AiHologramAccent reducedMotion={reducedMotion} />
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
          size={isMobile ? 0.024 : 0.02}
          color="#9CA8B8"
          transparent
          opacity={0.38}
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
      camera={{ position: [0.2, 1.35, 4.35], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.55}
        color="#f5f7fa"
      />
      <pointLight position={[-3.2, 2.4, 2.2]} intensity={2.6} color="#4C8DFF" />
      <pointLight position={[3.4, 1.8, -1.8]} intensity={2.2} color="#9270FF" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={2.8}
            color="#4C8DFF"
            scale={4}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#9270FF"
            scale={[6, 2, 1]}
            position={[-4, 1, 2]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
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
        position={[0.1, -0.78, 0]}
        opacity={0.4}
        scale={7}
        blur={2.4}
        far={4}
        color="#04060b"
      />

      <OrbitControls
        target={[0.1, -0.08, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.15}
      />
    </Canvas>
  );
}
