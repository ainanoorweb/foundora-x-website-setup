"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";

export function StoryTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 50%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative space-y-14 md:space-y-20">
      <div className="absolute bottom-0 left-[7px] top-0 w-px bg-[var(--line)] md:left-1/2" aria-hidden />
      <motion.div className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-[var(--gold)] md:left-1/2" style={{ scaleY }} aria-hidden />
      {site.story.map((m, i) => (
        <li key={i} className={`relative grid gap-4 pl-10 md:grid-cols-2 md:gap-16 md:pl-0 ${i % 2 ? "md:[&>div]:col-start-2" : ""}`}>
          <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-[var(--gold)] bg-[var(--bg)] md:left-1/2 md:-translate-x-1/2" aria-hidden />
          <Reveal className={i % 2 ? "md:pl-4" : "md:pr-4 md:text-right"}>
            <p className="font-display text-[clamp(36px,4vw,60px)] font-semibold text-[var(--gold)]">{m.year}</p>
            <h3 className="type-3 mt-2">{m.title}</h3>
            <p className="mt-2 text-[var(--muted)]">{m.body}</p>
            {m.placeholder && <Badge tone="ph" className="mt-3">Placeholder</Badge>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
