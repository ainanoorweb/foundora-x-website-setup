"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "@/lib/store";
import { boxState } from "./targets";

const damp = THREE.MathUtils.damp;

function labelTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f2f0ea";
  ctx.fillRect(56, 150, 400, 212);
  ctx.strokeStyle = "#07090f";
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 164, 372, 184);
  ctx.fillStyle = "#07090f";
  ctx.font = "700 46px 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("YOUR BRAND", 256, 250);
  ctx.font = "500 20px monospace";
  ctx.fillText("MADE IN PAKISTAN · BATCH 001", 256, 300);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Face = { pos: [number, number, number]; rot: [number, number, number]; normal: [number, number, number] };
const FACES: Face[] = [
  { pos: [0, 0, 0.5], rot: [0, 0, 0], normal: [0, 0, 1] },
  { pos: [0, 0, -0.5], rot: [0, Math.PI, 0], normal: [0, 0, -1] },
  { pos: [0.5, 0, 0], rot: [0, Math.PI / 2, 0], normal: [1, 0, 0] },
  { pos: [-0.5, 0, 0], rot: [0, -Math.PI / 2, 0], normal: [-1, 0, 0] },
  { pos: [0, -0.5, 0], rot: [Math.PI / 2, 0, 0], normal: [0, -1, 0] },
];

/**
 * Product box for the Product → Packaging → Brand chapters.
 * Wireframe first, then solid. "Source it" slides in from a supplier node; "Make it" assembles face by face.
 * Then flaps fold in, a label prints, and colour flows over it. Drag rotation comes from the DOM overlay.
 */
export function ProductBox() {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const faces = useRef<(THREE.Mesh | null)[]>([]);
  const flapA = useRef<THREE.Group>(null);
  const flapB = useRef<THREE.Group>(null);
  const label = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);
  const slide = useRef(0);

  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), []);
  const wireMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#2ee6c5", transparent: true, opacity: 0 }), []);
  const faceMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2a2f45", roughness: 0.55, metalness: 0.05, transparent: true, opacity: 0, side: THREE.DoubleSide }),
    [],
  );
  const labelMat = useMemo(() => {
    if (typeof document === "undefined") return new THREE.MeshBasicMaterial();
    return new THREE.MeshBasicMaterial({ map: labelTexture(), transparent: true, opacity: 0 });
  }, []);
  const plain = useMemo(() => new THREE.Color("#2a2f45"), []);
  const brand = useMemo(() => new THREE.Color("#5b3df0"), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const r = root.current;
    if (!r) return;
    const c = store.mode === "home" ? store.chapter : 0;
    const s = boxState(c);
    r.visible = s.visible > 0.01;
    if (!r.visible) return;
    const mobile = viewport.aspect < 0.8;
    const unit = Math.min(viewport.width, viewport.height) * (mobile ? 0.24 : 0.28);
    r.position.set(mobile ? 0 : viewport.width * 0.25, mobile ? viewport.height * 0.25 : 0, 0);
    r.scale.setScalar(unit * (0.6 + 0.4 * s.visible));

    const make = store.productMode > 0.5;
    // Source it: whole box slides in from a supplier node (top right).
    slide.current = damp(slide.current, make ? 0 : 1 - s.solid, 4, delta);
    const off = make ? 0 : slide.current;
    if (spin.current) {
      spin.current.position.set(off * 2.2, off * 1.4, 0);
      const t = state.clock.elapsedTime;
      const idle = store.reducedMotion ? 0 : t * 0.35;
      spin.current.rotation.y = damp(spin.current.rotation.y, 0.6 + idle + store.drag.x, 6, delta);
      spin.current.rotation.x = damp(spin.current.rotation.x, 0.35 + store.drag.y, 6, delta);
    }

    wireMat.opacity = s.wire * (1 - s.solid * 0.6);
    faceMat.opacity = s.solid;
    tmp.copy(plain).lerp(brand, s.color);
    faceMat.color.copy(tmp);

    faces.current.forEach((m, i) => {
      if (!m) return;
      const f = FACES[i];
      // Make it: faces fly in one after another along their normals.
      const local = make ? Math.min(1, Math.max(0, s.solid * 1.6 - i * 0.12)) : 1;
      const d = (1 - local) * 1.4;
      m.position.set(f.pos[0] + f.normal[0] * d, f.pos[1] + f.normal[1] * d, f.pos[2] + f.normal[2] * d);
    });

    const open = -Math.PI * 0.62 * (1 - s.flaps);
    if (flapA.current) flapA.current.rotation.x = -open;
    if (flapB.current) flapB.current.rotation.x = open;
    labelMat.opacity = s.label;
    if (label.current) label.current.scale.set(1, Math.max(0.001, s.label), 1);
  });

  return (
    <group ref={root} visible={false}>
      <group ref={spin}>
        <lineSegments geometry={edges} material={wireMat} />
        {FACES.map((f, i) => (
          <mesh key={i} ref={(m) => { faces.current[i] = m; }} position={f.pos} rotation={f.rot} material={faceMat}>
            <planeGeometry args={[1, 1]} />
          </mesh>
        ))}
        {/* Top flaps hinged on the front and back top edges */}
        <group ref={flapA} position={[0, 0.5, 0.5]}>
          <mesh position={[0, 0, -0.25]} rotation={[-Math.PI / 2, 0, 0]} material={faceMat}>
            <planeGeometry args={[1, 0.5]} />
          </mesh>
        </group>
        <group ref={flapB} position={[0, 0.5, -0.5]}>
          <mesh position={[0, 0, 0.25]} rotation={[-Math.PI / 2, 0, 0]} material={faceMat}>
            <planeGeometry args={[1, 0.5]} />
          </mesh>
        </group>
        <mesh ref={label} position={[0, 0, 0.505]} material={labelMat}>
          <planeGeometry args={[0.9, 0.9]} />
        </mesh>
      </group>
    </group>
  );
}
