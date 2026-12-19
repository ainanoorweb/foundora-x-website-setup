"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const STAGES = ["Sourcing", "Packaging", "Delivery", "Online presence", "Marketing", "Sales"];

function arc(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => [+(cx + r * Math.cos(a)).toFixed(3), +(cy + r * Math.sin(a)).toFixed(3)];
  const [x0, y0] = p(r1, a0), [x1, y1] = p(r1, a1), [x2, y2] = p(r0, a1), [x3, y3] = p(r0, a0);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0} ${y0} A${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}

/** Self-diagnosis wheel: six segments fill with each 1–5 rating; the weakest are highlighted. */
export function AuditWheel({ ratings, onChange }: { ratings: number[]; onChange: (i: number, v: number) => void }) {
  const min = Math.min(...ratings);
  const weakest = ratings.map((r, i) => (r === min ? i : -1)).filter((i) => i >= 0);
  const n = STAGES.length;
  const gap = 0.04;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[440px]">
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label={`Diagnosis wheel. Weakest: ${weakest.map((i) => STAGES[i]).join(", ")}`}>
          {STAGES.map((s, i) => {
            const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + gap;
            const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - gap;
            const weak = weakest.includes(i) && min < 4;
            const fillR = 30 + (ratings[i] / 5) * 62;
            const mid = (a0 + a1) / 2;
            return (
              <g key={s}>
                <path d={arc(100, 100, 30, 92, a0, a1)} fill="var(--surface-2)" stroke="var(--line)" />
                <motion.path
                  initial={false}
                  animate={{ d: arc(100, 100, 30, fillR, a0, a1) }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  fill={weak ? "var(--danger)" : "var(--accent-2)"}
                  fillOpacity={weak ? 0.75 : 0.55}
                />
                <text x={100 + Math.cos(mid) * 78} y={100 + Math.sin(mid) * 78} textAnchor="middle" dominantBaseline="middle" fontSize="6.5" fill="var(--text)" fontFamily="var(--font-mono)" style={{ textTransform: "uppercase" }}>
                  {s.split(" ")[0]}
                </text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="26" fill="var(--bg)" stroke="var(--line-strong)" />
          <text x="100" y="97" textAnchor="middle" fontSize="13" fill="var(--text)" fontFamily="var(--font-display)" fontWeight="600">{(ratings.reduce((a, b) => a + b, 0) / n).toFixed(1)}</text>
          <text x="100" y="108" textAnchor="middle" fontSize="5" fill="var(--muted)" fontFamily="var(--font-mono)">AVERAGE / 5</text>
        </svg>
      </div>
      <div className="space-y-5">
        {STAGES.map((s, i) => {
          const weak = weakest.includes(i) && min < 4;
          return (
            <div key={s}>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor={`rate-${i}`} className={cn("font-medium", weak && "text-[var(--danger)]")}>{s} {weak && <span className="mono ml-2 text-[10px]">Weakest</span>}</label>
                <span className="mono text-[var(--muted)]">{ratings[i]} / 5</span>
              </div>
              <input id={`rate-${i}`} type="range" min={1} max={5} step={1} value={ratings[i]} onChange={(e) => onChange(i, Number(e.target.value))} className="h-2 w-full cursor-pointer" aria-valuetext={`${ratings[i]} out of 5`} />
            </div>
          );
        })}
        <p className="text-[13px] text-[var(--muted)]">1 = it&apos;s hurting the business · 5 = it&apos;s working well</p>
      </div>
    </div>
  );
}
