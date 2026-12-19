"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Counter } from "@/components/motion/Counter";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { CoreStatic } from "@/components/three/CoreStatic";

export function Hero() {
  return (
    <section data-chapter="0" className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 md:justify-center md:pb-0">
      <div className="glow -right-40 top-10 h-[520px] w-[520px] bg-[var(--accent)]" aria-hidden />
      <CoreStatic className="absolute right-[4%] top-[18%] h-[42vh] w-[42vh] max-md:left-1/2 max-md:top-[12%] max-md:h-[34vh] max-md:w-[34vh] max-md:-translate-x-1/2" />
      <div className="container-x relative">
        <div className="max-w-[920px]">
          <motion.p className="mono mb-8 flex items-center gap-3 text-[var(--muted)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>
            <span className="h-px w-8 bg-[var(--accent-2)]" aria-hidden />
            00 / Arrival · {site.tagline}
          </motion.p>
          <SplitText as="h1" immediate text="Every great brand starts as a spark." className="type-hero text-balance" highlight={[5]} delay={0.25} />
          <motion.p
            className="mt-8 max-w-xl text-[clamp(17px,1.4vw,20px)] text-[var(--muted)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {site.name} builds your business end to end, from the first idea to the customer&apos;s doorstep.
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap gap-3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <Magnetic>
              <ButtonLink href="/start" size="lg">Start your brand</ButtonLink>
            </Magnetic>
            <ButtonLink href="/audit" size="lg" variant="secondary">Fix my business</ButtonLink>
          </motion.div>
        </div>

        <motion.dl
          className="mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-[var(--line)] pt-8 md:mt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
        >
          {site.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mono mt-2 text-[10.5px] text-[var(--muted)]">{s.label}</dt>
              <dd className="font-display text-[clamp(28px,3.4vw,48px)] font-semibold text-[var(--gold)] tabular-nums" title={s.placeholder ? "Placeholder: add the real number in content/site.ts" : undefined}>
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className="mt-12 hidden items-center gap-4 md:flex" aria-hidden>
          <span className="relative block h-12 w-px overflow-hidden bg-[var(--line)]">
            <span className="absolute inset-0 bg-[var(--accent-2)]" style={{ animation: "cue 2.4s cubic-bezier(0.22,1,0.36,1) infinite" }} />
          </span>
          <span className="mono text-[var(--muted)]">Scroll to begin the journey</span>
        </div>
      </div>
    </section>
  );
}
