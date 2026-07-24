"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Sparkles,
  Torus,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function AuroraOrb() {
  const group = useRef<Group>(null);
  const wire = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (group.current) {
      // Gentle pointer parallax + constant drift.
      const { x, y } = state.pointer;
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = THREE_lerp(group.current.rotation.x, y * 0.3, 0.05);
      group.current.rotation.z = THREE_lerp(group.current.rotation.z, x * 0.2, 0.05);
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.08;
      wire.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Glowing distorted core */}
      <Icosahedron args={[1.35, 12]}>
        <MeshDistortMaterial
          color="#0b3b30"
          emissive="#10b981"
          emissiveIntensity={0.55}
          roughness={0.25}
          metalness={0.6}
          distort={0.38}
          speed={1.6}
        />
      </Icosahedron>

      {/* Wireframe shell */}
      <Icosahedron ref={wire} args={[1.72, 2]}>
        <meshBasicMaterial color="#2dd4bf" wireframe transparent opacity={0.22} />
      </Icosahedron>

      {/* Orbiting ring — tilted to read as an ellipse hugging the orb */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <Torus args={[1.98, 0.012, 16, 128]} rotation={[1.15, 0.45, 0.12]}>
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
            roughness={0.3}
            transparent
            opacity={0.85}
          />
        </Torus>
      </Float>
    </group>
  );
}

// tiny lerp helper (avoids extra import churn)
function THREE_lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 5]} intensity={90} color="#34d399" />
      <pointLight position={[-6, -3, 2]} intensity={70} color="#22d3ee" />
      <pointLight position={[0, 5, -6]} intensity={60} color="#2dd4bf" />

      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
        <AuroraOrb />
      </Float>

      <Sparkles count={80} scale={9} size={2.4} speed={0.35} color="#6ee7b7" opacity={0.7} />
      <Sparkles count={40} scale={7} size={1.4} speed={0.2} color="#22d3ee" opacity={0.5} />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
