"use client";

import { motion } from "framer-motion";

/** Animated X that resolves into a check: used on form success screens. */
export function SuccessCheck({ title, body, children }: { title: string; body?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center py-10 text-center" role="status" aria-live="polite">
      <svg viewBox="0 0 80 80" className="h-24 w-24" aria-hidden>
        <motion.circle cx="40" cy="40" r="36" fill="none" stroke="var(--accent-2)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
        <motion.path d="M24 24 56 56" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 1, opacity: 1 }} animate={{ pathLength: 0, opacity: 0 }} transition={{ delay: 0.6, duration: 0.4 }} />
        <motion.path d="M56 24 24 56" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 1, opacity: 1 }} animate={{ pathLength: 0, opacity: 0 }} transition={{ delay: 0.6, duration: 0.4 }} />
        <motion.path d="M25 41 35 51 56 30" fill="none" stroke="var(--accent-2)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
      </svg>
      <h2 className="type-3 mt-6">{title}</h2>
      {body && <p className="mt-3 max-w-md text-[var(--muted)]">{body}</p>}
      {children}
    </div>
  );
}
