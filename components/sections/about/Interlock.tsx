"use client";

import { motion } from "framer-motion";

/** The Network + the digital team: two interlocking circles that animate into an X. */
export function Interlock() {
  const t = { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const };
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Two circles, the Network and the digital team, overlapping and resolving into an X">
        <motion.circle cx="80" cy="100" r="50" fill="color-mix(in oklab, var(--accent-2) 10%, transparent)" stroke="var(--accent-2)" strokeWidth="1.2" initial={{ cx: 60 }} whileInView={{ cx: 82 }} viewport={{ once: true, amount: 0.6 }} transition={t} />
        <motion.circle cx="120" cy="100" r="50" fill="color-mix(in oklab, var(--accent) 10%, transparent)" stroke="var(--accent)" strokeWidth="1.2" initial={{ cx: 140 }} whileInView={{ cx: 118 }} viewport={{ once: true, amount: 0.6 }} transition={t} />
        <motion.path d="M84 76 L116 124" stroke="url(#il)" strokeWidth="7" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ ...t, delay: 1 }} />
        <motion.path d="M116 76 L104 94 M96 106 L84 124" stroke="url(#il)" strokeWidth="7" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ ...t, delay: 1.2 }} />
        <defs>
          <linearGradient id="il" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent-2)" /></linearGradient>
        </defs>
        <text x="40" y="170" fontSize="8" fill="var(--muted)" fontFamily="var(--font-mono)" letterSpacing="1">THE NETWORK</text>
        <text x="118" y="170" fontSize="8" fill="var(--muted)" fontFamily="var(--font-mono)" letterSpacing="1">DIGITAL TEAM</text>
      </svg>
    </div>
  );
}
