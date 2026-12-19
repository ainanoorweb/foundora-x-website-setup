"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";

export function VettingChecklist() {
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {site.vettingSteps.map((s, i) => (
        <motion.li
          key={s.title}
          className="card relative overflow-hidden p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between">
            <span className="mono text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
              <circle cx="12" cy="12" r="11" fill="none" stroke="var(--line-strong)" />
              <motion.path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.12, duration: 0.6 }} />
            </svg>
          </div>
          <h3 className="mt-8 font-display text-[22px] font-semibold">{s.title}</h3>
          <p className="mt-2 text-[14px] text-[var(--muted)]">{s.body}</p>
        </motion.li>
      ))}
    </ol>
  );
}
