"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Partner, PartnerCategory } from "@/lib/schemas";
import { store } from "@/lib/store";

export const NODE_COLORS: Record<PartnerCategory, string> = {
  manufacturer: "#2ee6c5",
  supplier: "#7c5cff",
  packaging: "#e8b86d",
  courier: "#f2f0ea",
};

function fib(i: number, n: number, r: number): [number, number, number] {
  const y = 1 - (i / (n - 1)) * 2;
  const rad = Math.sqrt(1 - y * y);
  const th = Math.PI * (3 - Math.sqrt(5)) * i;
  return [Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r];
}

function Globe({ partners, active, onHover, spin }: { partners: Partner[]; active: Set<PartnerCategory>; onHover: (p: Partner | null, e?: { x: number; y: number }) => void; spin: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const lattice = useMemo(() => {
    const n = 420;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) arr.set(fib(i, n, 2), i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  const nodes = useMemo(
    () => partners.map((p, i) => ({ p, pos: fib((i * 37 + 11) % 97, 97, 2.02) as [number, number, number] })),
    [partners],
  );

  // Connection lines from each node to its nearest two neighbours.
  const lines = useMemo(() => {
    const pts: number[] = [];
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ j, d: new THREE.Vector3(...a.pos).distanceTo(new THREE.Vector3(...b.pos)) }))
        .filter((x) => x.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 2);
      near.forEach(({ j }) => pts.push(...a.pos, ...nodes[j].pos));
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, [nodes]);

  useFrame((s, d) => {
    if (!group.current || !spin || store.reducedMotion) return;
    if (!hovered) group.current.rotation.y += d * 0.12;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.25 + s.pointer.y * 0.15, 2, d);
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.97, 48, 48]} />
        <meshBasicMaterial color="#7c5cff" transparent opacity={0.04} />
      </mesh>
      <points geometry={lattice}>
        <pointsMaterial size={0.018} color="#9aa1b5" transparent opacity={0.35} sizeAttenuation />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#2ee6c5" transparent opacity={0.22} />
      </lineSegments>
      {nodes.map(({ p, pos }) => {
        const on = active.has(p.category);
        const isH = hovered === p.id;
        return (
          <mesh
            key={p.id}
            position={pos}
            scale={on ? (isH ? 1.8 : 1) : 0.4}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(p.id);
              onHover(on ? p : null, { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY });
            }}
            onPointerMove={(e) => on && onHover(p, { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY })}
            onPointerOut={() => {
              setHovered(null);
              onHover(null);
            }}
          >
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={NODE_COLORS[p.category]} transparent opacity={on ? 1 : 0.15} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function NetworkGlobe(props: { partners: Partner[]; active: Set<PartnerCategory>; onHover: (p: Partner | null, e?: { x: number; y: number }) => void; spin?: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6.2], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <Globe {...props} spin={props.spin ?? true} />
    </Canvas>
  );
}
