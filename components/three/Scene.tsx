"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { setStore, store } from "@/lib/store";
import { Core } from "./Core";
import { Particles } from "./Particles";
import { ProductBox } from "./ProductBox";

/** The one shared canvas, fixed behind all content. Mounted once in the root layout. */
export default function Scene() {
  const [lowPower, setLowPower] = useState(store.lowPower);
  const [dpr, setDpr] = useState(1.5);
  const count = lowPower ? 360 : 1200; // -70% particles on low-power devices

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, Math.min(1.75, dpr)]}
        camera={{ position: [0, 0, 6], fov: 35 }}
        gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setStore({ ready: true })}
      >
        <PerformanceMonitor
          onDecline={() => {
            setDpr(1);
            setLowPower(true);
            setStore({ lowPower: true });
          }}
          onIncline={() => setDpr(1.75)}
        />
        <AdaptiveDpr pixelated={false} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <directionalLight position={[-4, -2, 2]} intensity={0.6} color="#2ee6c5" />
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.5} position={[0, 4, 3]} scale={[8, 2, 1]} color="#ffffff" />
          <Lightformer intensity={1.6} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#7c5cff" />
          <Lightformer intensity={1.4} position={[5, -1, 2]} scale={[2, 6, 1]} color="#2ee6c5" />
          <Lightformer intensity={0.8} position={[0, -4, 1]} scale={[8, 1, 1]} color="#e8b86d" />
        </Environment>
        <Core lowPower={lowPower} />
        <Particles count={count} />
        <ProductBox />
        {!lowPower && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.72} luminanceSmoothing={0.2} />
            <Vignette eskil={false} offset={0.25} darkness={0.45} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
