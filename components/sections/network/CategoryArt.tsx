"use client";

import { motion } from "framer-motion";
import type { PartnerCategory } from "@/lib/schemas";

function Gear({ cx, cy, r, teeth, dur, reverse }: { cx: number; cy: number; r: number; teeth: number; dur: number; reverse?: boolean }) {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : r * 0.82;
    pts.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`);
  }
  return (
    <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: `spin-slow ${dur}s linear infinite ${reverse ? "reverse" : ""}` }}>
      <polygon points={pts.join(" ")} fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={r * 0.3} fill="none" stroke="var(--accent-2)" strokeWidth="1" />
    </g>
  );
}

/** Category illustration: gears (manufacturers), stacked crates (suppliers), folding box (packaging). */
export function CategoryArt({ category }: { category: PartnerCategory }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]" aria-hidden>
      <svg viewBox="0 0 200 200" className="h-full w-full">
        {category === "manufacturer" && (
          <>
            <Gear cx={80} cy={90} r={46} teeth={12} dur={24} />
            <Gear cx={142} cy={128} r={30} teeth={8} dur={16} reverse />
            <Gear cx={130} cy={56} r={20} teeth={6} dur={11} reverse />
          </>
        )}
        {category === "supplier" &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3, row = Math.floor(i / 3);
            const x = 40 + col * 42 + row * 21, y = 130 - row * 40;
            return (
              <motion.g key={i} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                <rect x={x} y={y} width="40" height="38" rx="2" fill="color-mix(in oklab, var(--accent) 16%, transparent)" stroke="var(--accent)" strokeWidth="1" />
                <path d={`M${x} ${y} l40 38 M${x + 40} ${y} l-40 38`} stroke="var(--accent)" strokeWidth="0.6" opacity="0.6" />
              </motion.g>
            );
          })}
        {category === "packaging" && (
          <g>
            <path d="M60 90 L100 110 L140 90 L140 150 L100 170 L60 150 Z" fill="color-mix(in oklab, var(--gold) 14%, transparent)" stroke="var(--gold)" strokeWidth="1" />
            <path d="M100 110 V170" stroke="var(--gold)" strokeWidth="1" />
            <motion.path d="M60 90 L100 110 L80 60 L40 40 Z" fill="color-mix(in oklab, var(--gold) 24%, transparent)" stroke="var(--gold)" strokeWidth="1" animate={{ d: ["M60 90 L100 110 L80 60 L40 40 Z", "M60 90 L100 110 L140 90 L100 70 Z", "M60 90 L100 110 L80 60 L40 40 Z"] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
            <motion.path d="M140 90 L100 110 L120 60 L160 40 Z" fill="color-mix(in oklab, var(--gold) 24%, transparent)" stroke="var(--gold)" strokeWidth="1" animate={{ d: ["M140 90 L100 110 L120 60 L160 40 Z", "M140 90 L100 110 L60 90 L100 70 Z", "M140 90 L100 110 L120 60 L160 40 Z"] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} />
          </g>
        )}
        {category === "courier" && (
          <g>
            <path d="M30 150 Q 100 40 170 120" fill="none" stroke="var(--line-strong)" />
            <motion.circle r="5" fill="var(--accent-2)" animate={{ offsetDistance: ["0%", "100%"] }} style={{ offsetPath: "path('M30 150 Q 100 40 170 120')" }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
          </g>
        )}
      </svg>
    </div>
  );
}
