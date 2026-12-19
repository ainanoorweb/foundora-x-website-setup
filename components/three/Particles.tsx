"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { store } from "@/lib/store";
import { coreTarget, particleWeights } from "./targets";

function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** Particle field that morphs between drift (around the Core), gather (spark), constellation (niche) and spiral (growth). */
export function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const viewport = useThree((s) => s.viewport);
  const lineRef = useRef<{ material: THREE.Material & { opacity: number } } | null>(null);

  const layouts = useMemo(() => {
    const drift = new Float32Array(count * 3);
    const constellation = new Float32Array(count * 3);
    const spiral = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color("#7c5cff"), new THREE.Color("#2ee6c5"), new THREE.Color("#e8b86d"), new THREE.Color("#f2f0ea")];
    for (let i = 0; i < count; i++) {
      // Drift: shell around origin (in Core units)
      const u = rand(i + 1), v = rand(i + 2), r = 1.6 + rand(i + 3) * 2.2;
      const th = u * Math.PI * 2, ph = Math.acos(2 * v - 1);
      drift.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph) * 0.6], i * 3);
      // Constellation: wide flat field (normalised -1..1)
      constellation.set([rand(i + 4) * 2 - 1, rand(i + 5) * 2 - 1, (rand(i + 6) - 0.5) * 0.6], i * 3);
      // Spiral: upward helix
      const t = i / count;
      const a = t * Math.PI * 14;
      const rr = 0.4 + t * 2.2;
      spiral.set([Math.cos(a) * rr, -2.2 + t * 5, Math.sin(a) * rr * 0.6], i * 3);
      const col = palette[i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : i % 11 === 0 ? 3 : 0];
      colors.set([col.r, col.g, col.b], i * 3);
    }
    return { drift, constellation, spiral, colors };
  }, [count]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("color", new THREE.BufferAttribute(layouts.colors, 3));
    return g;
  }, [count, layouts]);

  // Highlighted constellation path (6 points).
  const pathIdx = useMemo(() => [3, 41, 88, 130, 177, 220].map((n) => n % count), [count]);
  const linePoints = useMemo(() => pathIdx.map(() => new THREE.Vector3()), [pathIdx]);

  const material = useMemo(
    () => new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending }),
    [],
  );

  useFrame((state) => {
    const p = points.current;
    if (!p) return;
    const time = state.clock.elapsedTime;
    const mobile = viewport.aspect < 0.8;
    const w = particleWeights(store.mode, store.chapter);
    const core = coreTarget(mobile, time, 0);
    const unit = Math.min(viewport.width, viewport.height) * 0.3;
    const cx = (core.x * viewport.width) / 2;
    const cy = (core.y * viewport.height) / 2;
    const homeX = mobile ? 0 : viewport.width * 0.25;
    const pos = geometry.attributes.position.array as Float32Array;
    const rot = store.reducedMotion ? 0 : time * 0.05;
    const cosR = Math.cos(rot), sinR = Math.sin(rot);
    const driftScale = unit * Math.max(0.35, core.scale || 0.35);
    for (let i = 0; i < count; i++) {
      const o = i * 3;
      const dx = layouts.drift[o], dy = layouts.drift[o + 1], dz = layouts.drift[o + 2];
      const rx = dx * cosR - dz * sinR, rz = dx * sinR + dz * cosR;
      let x = (cx + rx * driftScale) * w.drift;
      let y = (cy + dy * driftScale + Math.sin(time * 0.3 + i) * 0.02) * w.drift;
      let z = rz * driftScale * w.drift;
      // Gather: pulled tightly toward the spark
      const gr = 0.15 + (i % 17) * 0.03;
      x += (cx + Math.cos(i + time * 0.6) * gr * unit) * w.gather;
      y += (cy + Math.sin(i * 1.3 + time * 0.6) * gr * unit) * w.gather;
      // Constellation
      x += (homeX + layouts.constellation[o] * viewport.width * (mobile ? 0.45 : 0.24)) * w.constellation;
      y += (layouts.constellation[o + 1] * viewport.height * 0.38) * w.constellation;
      z += layouts.constellation[o + 2] * w.constellation;
      // Spiral
      const sa = rot * 4;
      const sx = layouts.spiral[o] * Math.cos(sa) - layouts.spiral[o + 2] * Math.sin(sa);
      x += (cx + sx * unit * 0.6) * w.spiral;
      y += (cy + layouts.spiral[o + 1] * unit * 0.6) * w.spiral;
      z += layouts.spiral[o + 2] * unit * 0.3 * w.spiral;
      pos[o] = x;
      pos[o + 1] = y;
      pos[o + 2] = z;
    }
    geometry.attributes.position.needsUpdate = true;
    material.opacity = store.mode === "home" ? 0.85 : store.mode === "hidden" ? 0 : 0.45;
    material.size = 0.03 + w.constellation * 0.02;

    pathIdx.forEach((idx, k) => linePoints[k].set(pos[idx * 3], pos[idx * 3 + 1], pos[idx * 3 + 2]));
    const line = lineRef.current as unknown as { geometry: { setPositions: (a: number[]) => void }; material: { opacity: number } } | null;
    if (line) {
      line.geometry.setPositions(linePoints.flatMap((v) => [v.x, v.y, v.z]));
      line.material.opacity = w.constellation * 0.9;
    }
  });

  return (
    <>
      <points ref={points} geometry={geometry} material={material} frustumCulled={false} />
      <Line
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={lineRef as any}
        points={linePoints}
        color="#2ee6c5"
        lineWidth={1.5}
        transparent
        opacity={0}
        toneMapped={false}
      />
    </>
  );
}
