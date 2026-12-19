"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { store } from "@/lib/store";
import { coreTarget } from "./targets";

const damp = THREE.MathUtils.damp;

/**
 * The Core: an X-shaped crystal made from two intersecting beveled beams.
 * Beam B is split around the crossing (matching the logo's gap).
 */
export function Core({ lowPower }: { lowPower: boolean }) {
  const group = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const beamA = useRef<THREE.Group>(null);
  const beamB1 = useRef<THREE.Group>(null);
  const beamB2 = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const viewport = useThree((s) => s.viewport);
  const modeRef = useRef({ mode: store.mode, since: 0 });
  const cur = useRef({ x: 0.42, y: 0, scale: 0, spark: 0, glow: 1, split: 0 });

  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b9a8ff"),
      metalness: 0.05,
      roughness: lowPower ? 0.25 : 0.08,
      transmission: lowPower ? 0 : 1,
      thickness: 0.9,
      ior: 1.45,
      iridescence: 1,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [120, 520],
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color("#3a1fb8"),
      emissiveIntensity: 0.25,
      transparent: lowPower,
      opacity: lowPower ? 0.92 : 1,
      envMapIntensity: 1.2,
    });
    return m;
  }, [lowPower]);

  const glowMat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color("#cfc4ff"), transparent: true, opacity: 0.9, toneMapped: false }), []);
  const baseColor = useMemo(() => new THREE.Color("#b9a8ff"), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const time = state.clock.elapsedTime;
    if (modeRef.current.mode !== store.mode) modeRef.current = { mode: store.mode, since: time };
    const mobile = viewport.aspect < 0.8;
    const t = coreTarget(mobile, time, time - modeRef.current.since);
    const c = cur.current;
    const L = store.reducedMotion ? 20 : 3.2;
    c.x = damp(c.x, t.x, L, delta);
    c.y = damp(c.y, t.y, L, delta);
    c.scale = damp(c.scale, t.scale, L, delta);
    c.spark = damp(c.spark, t.spark, L, delta);
    c.glow = damp(c.glow, t.glow, L, delta);
    c.split = damp(c.split, t.split, 2.2, delta);

    const unit = Math.min(viewport.width, viewport.height) * 0.3;
    g.position.set((c.x * viewport.width) / 2, (c.y * viewport.height) / 2 + (store.reducedMotion ? 0 : Math.sin(time * 0.8) * 0.04), 0);
    g.scale.setScalar(Math.max(0.0001, c.scale * unit));
    g.visible = c.scale > 0.005;

    // Idle rotation + mouse tilt.
    if (tilt.current && !store.reducedMotion) {
      tilt.current.rotation.y += delta * (0.25 + store.pulse * 1.5);
      tilt.current.rotation.x = damp(tilt.current.rotation.x, -store.pointer.y * 0.25, 2, delta);
      tilt.current.rotation.z = damp(tilt.current.rotation.z, store.pointer.x * 0.15, 2, delta);
    }
    store.pulse = damp(store.pulse, 0, 1.5, delta);

    // Beams collapse into a point of light (spark), or separate (split / broken).
    const beamScale = Math.max(0.0001, 1 - c.spark);
    const s = c.split;
    const broken = s > 1.2;
    [beamA, beamB1, beamB2].forEach((ref, i) => {
      const b = ref.current;
      if (!b) return;
      b.scale.setScalar(beamScale);
      if (broken) {
        const ph = time * 0.25 + i * 2.1;
        b.position.set(Math.cos(ph) * 0.9 * (i === 0 ? 1 : -1), Math.sin(ph * 1.3) * 0.6 + (i - 1) * 0.5, Math.sin(ph) * 0.4);
        b.rotation.x = damp(b.rotation.x, Math.sin(ph) * 0.8, 1, delta);
        b.rotation.y = damp(b.rotation.y, Math.cos(ph) * 0.8, 1, delta);
      } else {
        const dir = i === 0 ? -1 : 1;
        b.position.x = damp(b.position.x, dir * s * 0.9, 3, delta);
        b.position.y = damp(b.position.y, 0, 3, delta);
        b.position.z = damp(b.position.z, 0, 3, delta);
        b.rotation.x = damp(b.rotation.x, 0, 3, delta);
        b.rotation.y = damp(b.rotation.y, 0, 3, delta);
      }
    });

    // Colour shift for the /start questionnaire.
    tmpColor.copy(baseColor).offsetHSL(store.hue * 0.35, 0, 0);
    material.color.lerp(tmpColor, 0.06);
    material.emissiveIntensity = 0.2 + c.glow * 0.15;

    if (glow.current) {
      // At rest the glow hides inside the crossing; as a spark it becomes a small bright point.
      const gs = 0.12 - c.spark * 0.075 + Math.sin(time * 2.4) * 0.006 * c.spark;
      glow.current.scale.setScalar(Math.max(0.01, gs));
      glowMat.opacity = 0.4 + c.spark * 0.6;
    }
    if (light.current) light.current.intensity = 2 + c.glow * 6;
  });

  const beam = (len: number) => (
    <RoundedBox args={[len, 0.26, 0.26]} radius={0.08} smoothness={lowPower ? 2 : 4} material={material} />
  );

  return (
    <group ref={group}>
      <group ref={tilt}>
        <group ref={beamA} rotation={[0, 0, Math.PI / 4]}>
          {beam(2.4)}
        </group>
        <group ref={beamB1}>
          <group rotation={[0, 0, -Math.PI / 4]} position={[0.5, 0.5, 0]}>
            {beam(0.95)}
          </group>
        </group>
        <group ref={beamB2}>
          <group rotation={[0, 0, -Math.PI / 4]} position={[-0.5, -0.5, 0]}>
            {beam(0.95)}
          </group>
        </group>
        <mesh ref={glow} material={glowMat}>
          <sphereGeometry args={[1, 24, 24]} />
        </mesh>
        <pointLight ref={light} color="#8f7bff" distance={6} decay={2} />
      </group>
    </group>
  );
}
