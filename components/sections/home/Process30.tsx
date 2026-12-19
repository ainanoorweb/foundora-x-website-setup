"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const weeks = [
  { w: "Week 1", t: "Discovery", b: "Questionnaire, discovery call, niche research and a written plan with budget and timeline." },
  { w: "Week 2", t: "Sourcing and samples", b: "Suppliers or manufacturers matched from the Network, samples ordered and inspected." },
  { w: "Week 3", t: "Brand and build", b: "Identity, packaging artwork, website and content prepared in parallel." },
  { w: "Week 4", t: "Launch", b: "Store live, first campaigns running, leads handled and the first orders on their way." },
];

export function Process30() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section className="container-x section-y">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <SectionHeader eyebrow="Process" title="Your first 30 days." body="A typical launch with a sourced product. Manufactured products take longer; you get a written timeline before you pay." />
        </div>
        <div ref={ref} className="relative lg:col-span-7">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-[var(--line)]" aria-hidden />
          <motion.div className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-[var(--accent-2)]" style={{ scaleY }} aria-hidden />
          <ol className="space-y-16">
            {weeks.map((w) => (
              <li key={w.w} className="relative pl-14">
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent-2)] bg-[var(--bg)]" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                <Reveal>
                  <p className="mono text-[var(--muted)]">{w.w}</p>
                  <h3 className="type-3 mt-2">{w.t}</h3>
                  <p className="mt-3 max-w-lg text-[var(--muted)]">{w.b}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
