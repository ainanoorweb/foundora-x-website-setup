"use client";

import { motion } from "framer-motion";
import type { Pillar } from "@/lib/schemas";

const ease = [0.22, 1, 0.36, 1] as const;

/** A small, unique animation per pillar: Build = assembling cubes, Brand = morphing shapes, Grow = rising graph lines, Run = flowing routes. */
export function PillarArt({ pillar }: { pillar: Pillar }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]" aria-hidden>
      <div className="glow inset-[20%] bg-[var(--accent)]" />
      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        {pillar === "build" && <Cubes />}
        {pillar === "brand" && <Morph />}
        {pillar === "grow" && <Graph />}
        {pillar === "run" && <Routes />}
      </svg>
    </div>
  );
}

function Cube({ x, y, d }: { x: number; y: number; d: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d, duration: 0.9, ease }}>
      <path d={`M${x} ${y} l20 -10 l20 10 l-20 10z`} fill="color-mix(in oklab, var(--accent-2) 40%, transparent)" stroke="var(--accent-2)" strokeWidth="0.8" />
      <path d={`M${x} ${y} l20 10 v24 l-20 -10z`} fill="color-mix(in oklab, var(--accent) 35%, transparent)" stroke="var(--accent-2)" strokeWidth="0.8" />
      <path d={`M${x + 40} ${y} l-20 10 v24 l20 -10z`} fill="color-mix(in oklab, var(--accent) 18%, transparent)" stroke="var(--accent-2)" strokeWidth="0.8" />
    </motion.g>
  );
}
function Cubes() {
  const pos = [[60, 120, 0.1], [100, 120, 0.3], [80, 130, 0.5], [80, 96, 0.7], [120, 130, 0.9], [100, 106, 1.1]] as const;
  return <g>{pos.map(([x, y, d], i) => <Cube key={i} x={x} y={y} d={d} />)}</g>;
}

function Morph() {
  const shapes = [
    "M100 40 L160 100 L100 160 L40 100 Z",
    "M100 40 C 150 40 160 70 160 100 C 160 150 130 160 100 160 C 60 160 40 140 40 100 C 40 60 60 40 100 40 Z",
    "M60 50 L140 50 L150 150 L50 150 Z",
  ];
  return (
    <>
      <motion.path d={shapes[0]} fill="none" stroke="var(--accent-2)" strokeWidth="1.5" animate={{ d: [...shapes, shapes[0]] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.circle cx="100" cy="100" r="18" fill="var(--gold)" opacity="0.8" animate={{ r: [18, 26, 18] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      <motion.rect x="85" y="85" width="30" height="30" fill="none" stroke="var(--accent)" strokeWidth="1.5" animate={{ rotate: 360 }} style={{ originX: "100px", originY: "100px" }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} />
    </>
  );
}

function Graph() {
  const lines = [
    "M20 170 L60 150 L100 130 L140 90 L180 40",
    "M20 175 L60 165 L100 150 L140 125 L180 95",
    "M20 180 L60 175 L100 168 L140 150 L180 135",
  ];
  return (
    <>
      {[40, 80, 120, 160].map((y) => <line key={y} x1="20" x2="180" y1={y} y2={y} stroke="var(--line)" />)}
      {lines.map((d, i) => (
        <motion.path key={i} d={d} fill="none" stroke={["var(--accent-2)", "var(--accent)", "var(--gold)"][i]} strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 + i * 0.25, duration: 1.6, ease }} />
      ))}
      <motion.circle cx="180" cy="40" r="4" fill="var(--accent-2)" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ delay: 1.8, duration: 0.6 }} />
    </>
  );
}

function Routes() {
  const paths = ["M30 160 Q 70 60 170 50", "M30 160 Q 110 150 170 110", "M30 160 Q 60 110 110 30"];
  return (
    <>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth="1" />
          <motion.path d={d} fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 190" animate={{ strokeDashoffset: [200, 0] }} transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }} />
        </g>
      ))}
      <circle cx="30" cy="160" r="6" fill="var(--gold)" />
      {[[170, 50], [170, 110], [110, 30]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="var(--text)" />)}
    </>
  );
}
