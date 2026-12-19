"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Numbered steps with a connecting line that draws as you scroll. */
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      <div className="absolute left-[19px] top-0 h-full w-px bg-[var(--line)] md:left-0 md:top-[19px] md:h-px md:w-full" aria-hidden />
      <motion.div className="absolute left-[19px] top-0 h-full w-px origin-top bg-[var(--accent-2)] md:hidden" style={{ scaleY: scale }} aria-hidden />
      <motion.div className="absolute left-0 top-[19px] hidden h-px w-full origin-left bg-[var(--accent-2)] md:block" style={{ scaleX: scale }} aria-hidden />
      {steps.map((s, i) => (
        <li key={s.title} className="relative pl-14 md:pl-0 md:pt-16">
          <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent-2)] bg-[var(--bg)] font-mono text-[13px]">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-[20px] font-semibold">{s.title}</h3>
          <p className="mt-2 text-[15px] text-[var(--muted)]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
