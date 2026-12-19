"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const tracks = [
  {
    id: "A",
    label: "Track A · Launch",
    title: "Launch a new brand",
    steps: ["Questionnaire and niche recommendation", "Sourcing or manufacturing", "Packaging and brand identity", "Website, social, SEO and ads", "Sales, packing and COD delivery"],
    cta: { label: "Start your brand", href: "/start" },
    color: "var(--accent)",
  },
  {
    id: "B",
    label: "Track B · Fix",
    title: "Fix an existing business",
    steps: ["Self-diagnosis across six stages", "Audit call and numbers review", "Find the weakest stage", "Written, prioritised action plan", "Fix it with us, or on your own"],
    cta: { label: "Fix my business", href: "/audit" },
    color: "var(--accent-2)",
  },
];

export function TwoTracks() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section className="container-x section-y">
      <SectionHeader eyebrow="Two ways in" title="Wherever you are, there's a track." body="New founders and existing businesses get the same team and the same Network, pointed at different problems." />
      <div className="mt-16 flex flex-col gap-4 lg:flex-row">
        {tracks.map((t) => (
          <motion.article
            key={t.id}
            layout
            onHoverStart={() => setHover(t.id)}
            onHoverEnd={() => setHover(null)}
            onFocus={() => setHover(t.id)}
            onBlur={() => setHover(null)}
            className={cn("card relative overflow-hidden p-8 transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-12", hover === t.id ? "lg:flex-[1.35]" : hover ? "lg:flex-[0.85]" : "lg:flex-1")}
          >
            <div className="glow -right-24 -top-24 h-72 w-72" style={{ background: t.color, opacity: hover === t.id ? 0.35 : 0.15, transition: "opacity .6s" }} aria-hidden />
            <p className="mono relative text-[var(--muted)]">{t.label}</p>
            <h3 className="type-3 relative mt-4 text-[clamp(28px,3vw,44px)]">{t.title}</h3>
            <ol className="relative mt-8 space-y-3">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4 border-t border-[var(--line)] pt-3">
                  <span className="mono mt-1 text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="relative mt-10">
              <ButtonLink href={t.cta.href} variant={t.id === "A" ? "primary" : "secondary"}>{t.cta.label}</ButtonLink>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
