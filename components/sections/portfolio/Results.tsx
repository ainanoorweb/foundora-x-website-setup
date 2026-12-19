"use client";

import { motion } from "framer-motion";
import type { Metric } from "@/lib/schemas";
import { Counter } from "@/components/motion/Counter";

/** Animated metric counters and a before/after bar chart. Values only from content. */
export function Results({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {metrics.map((m) => {
        const max = Math.max(m.before ?? 0, m.after ?? 0) || 1;
        const pre = m.unit === "PKR" ? "PKR " : "";
        const suf = m.unit && m.unit !== "PKR" ? (m.unit === "x" ? "x" : ` ${m.unit}`) : "";
        return (
          <div key={m.label} className="card p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="mono text-[var(--muted)]">{m.label}</p>
              <p className="mono text-[10.5px] text-[var(--muted)]">{m.period}</p>
            </div>
            <p className="mt-4 font-display text-[44px] font-semibold text-[var(--accent-2)]">
              <Counter value={m.after} prefix={pre} suffix={suf} decimals={m.unit === "x" ? 1 : 0} />
            </p>
            <div className="mt-6 space-y-3" role="img" aria-label={`${m.label}: before ${m.before ?? "not provided"}, after ${m.after ?? "not provided"}`}>
              {[["Before", m.before, "var(--line-strong)"], ["After", m.after, "var(--accent-2)"]].map(([l, v, c]) => (
                <div key={l as string} className="flex items-center gap-3">
                  <span className="mono w-14 text-[10px] text-[var(--muted)]">{l as string}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <motion.div className="h-full rounded-full" style={{ background: c as string }} initial={{ width: 0 }} whileInView={{ width: v === null ? "0%" : `${((v as number) / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                  <span className="w-20 text-right text-[13px]">{v === null ? "[__]" : `${pre}${(v as number).toLocaleString("en-PK")}${suf}`}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
