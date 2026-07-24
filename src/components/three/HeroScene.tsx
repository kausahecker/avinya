"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Edges } from "@react-three/drei";
import { Suspense, useMemo, useRef, type ReactNode } from "react";
import type { Group, Mesh } from "three";

type ShapeKind = "octahedron" | "icosahedron" | "dodecahedron" | "torus" | "tetrahedron";

function Geometry({ kind }: { kind: ShapeKind }) {
  switch (kind) {
    case "octahedron":
      return <octahedronGeometry args={[1, 0]} />;
    case "icosahedron":
      return <icosahedronGeometry args={[1, 0]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[1, 0]} />;
    case "tetrahedron":
      return <tetrahedronGeometry args={[1, 0]} />;
    case "torus":
      return <torusGeometry args={[0.82, 0.12, 8, 36]} />;
  }
}

function Shape({
  kind,
  position,
  scale,
  spin,
  edge,
}: {
  kind: ShapeKind;
  position: [number, number, number];
  scale: number;
  spin: [number, number];
  edge: string;
}) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * spin[0];
    mesh.current.rotation.y += delta * spin[1];
  });

  return (
    <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={mesh} position={position} scale={scale}>
        <Geometry kind={kind} />
        {/* dark, matte body — reads as a solid object, not a light source */}
        <meshStandardMaterial
          color="#0c0f0e"
          metalness={0.6}
          roughness={0.45}
          emissive="#04140d"
          emissiveIntensity={0.4}
        />
        {/* crisp emerald wireframe edges — the only accent */}
        <Edges threshold={12} color={edge} />
      </mesh>
    </Float>
  );
}

function Scatter() {
  const group = useRef<Group>(null);
  const { viewport } = useThree();

  const w = viewport.width;
  const h = viewport.height;
  const aspect = w / h;
  const narrow = aspect < 0.85; // portrait / phones

  // Anchor shapes to the screen EDGES (not a fraction of center) so they stay
  // clear of the headline on every aspect ratio. `xk`/`yf` are fractions of the
  // half-viewport; `push` shoves them partly off-screen on phones.
  const halfW = w / 2;
  const halfH = h / 2;
  const push = narrow ? 1.18 : 1;
  const s = narrow ? 0.5 : Math.min(1, Math.max(0.72, w / 11));

  const shapes = useMemo(() => {
    const desktop = [
      { kind: "octahedron" as const, side: -1, xk: 0.9, yf: 0.62, z: 0, base: 0.62, spin: [0.15, 0.22] as [number, number], edge: "#34d399" },
      { kind: "icosahedron" as const, side: 1, xk: 0.92, yf: 0.44, z: -1.2, base: 0.72, spin: [-0.1, 0.16] as [number, number], edge: "#2dd4bf" },
      { kind: "torus" as const, side: 1, xk: 0.86, yf: -0.62, z: 0.4, base: 0.5, spin: [0.18, 0.1] as [number, number], edge: "#34d399" },
      { kind: "dodecahedron" as const, side: -1, xk: 0.92, yf: -0.58, z: -0.6, base: 0.58, spin: [0.12, -0.18] as [number, number], edge: "#2dd4bf" },
      { kind: "tetrahedron" as const, side: -1, xk: 0.74, yf: -0.05, z: -2.6, base: 0.42, spin: [0.2, 0.28] as [number, number], edge: "#1f7a5b" },
    ];
    if (!narrow) return desktop;
    // phones: keep just two corner shapes, pushed to the edges
    return [
      { kind: "octahedron" as const, side: -1, xk: 0.98, yf: 0.72, z: 0, base: 0.6, spin: [0.15, 0.22] as [number, number], edge: "#34d399" },
      { kind: "icosahedron" as const, side: 1, xk: 0.98, yf: -0.66, z: -0.4, base: 0.66, spin: [-0.1, 0.16] as [number, number], edge: "#2dd4bf" },
    ];
  }, [narrow]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const tx = state.pointer.x * 0.12;
    const ty = state.pointer.y * 0.1;
    group.current.rotation.y += (tx - group.current.rotation.y) * Math.min(1, delta * 2);
    group.current.rotation.x += (-ty - group.current.rotation.x) * Math.min(1, delta * 2);
  });

  return (
    <group ref={group}>
      {shapes.map((sh, i) => (
        <Shape
          key={i}
          kind={sh.kind}
          position={[sh.side * halfW * sh.xk * push, sh.yf * halfH, sh.z]}
          scale={sh.base * s}
          spin={sh.spin}
          edge={sh.edge}
        />
      ))}
      {/* faint oversized wireframe far behind for depth */}
      <mesh position={[0, 0, -6]} scale={narrow ? 2.6 : 3.4}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#0f2a20" wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function Rig(): ReactNode {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#e8fff6" />
      <pointLight position={[-6, -2, 3]} intensity={18} color="#10b981" />
      <Scatter />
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
        <Rig />
      </Suspense>
    </Canvas>
  );
}
