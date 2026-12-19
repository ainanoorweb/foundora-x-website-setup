"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brands } from "@/content/brands";
import { Chip, Badge } from "@/components/ui/Badge";
import { XMark } from "@/components/ui/Logo";

export function BrandsGrid() {
  const [niche, setNiche] = useState("all");
  const [track, setTrack] = useState<"all" | "A" | "B">("all");
  const niches = [...new Set(brands.map((b) => b.niche))];
  const list = brands.filter((b) => (niche === "all" || b.niche === niche) && (track === "all" || b.track === track));
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by niche">
          <Chip active={niche === "all"} onClick={() => setNiche("all")}>All niches</Chip>
          {niches.map((n) => <Chip key={n} active={niche === n} onClick={() => setNiche(n)}>{n}</Chip>)}
        </div>
        <div className="flex gap-2" role="group" aria-label="Filter by track">
          {(["all", "A", "B"] as const).map((t) => <Chip key={t} active={track === t} onClick={() => setTrack(t)}>{t === "all" ? "Both tracks" : t === "A" ? "Launch" : "Fix"}</Chip>)}
        </div>
      </div>
      <motion.ul layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((b, i) => (
            <motion.li key={`${b.name}-${i}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`card flex flex-col gap-5 p-6 ${b.placeholder ? "border-dashed" : ""}`}>
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line-strong)]">
                  {b.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.logo} alt={`${b.name} logo`} className="h-10 w-10 object-contain" />
                  ) : (
                    <XMark className="h-6 w-6 opacity-40" />
                  )}
                </div>
                <Badge tone={b.track === "A" ? "accent" : "teal"}>{b.track === "A" ? "Launch" : "Fix"}</Badge>
              </div>
              <div>
                <p className="mono text-[10.5px] text-[var(--muted)]">{b.niche}</p>
                <h3 className="mt-1 font-display text-[22px] font-semibold">{b.name}</h3>
                <p className="mt-2 text-[15px] text-[var(--muted)]">{b.story}</p>
              </div>
              {b.link && <Link href={b.link} className="mono mt-auto text-[11px] text-[var(--accent-2)] hover:underline">Read the case study →</Link>}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-10 text-center text-[var(--muted)]">No brands match these filters yet.</p>}
    </div>
  );
}
