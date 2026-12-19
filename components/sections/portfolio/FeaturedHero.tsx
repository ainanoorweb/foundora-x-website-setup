"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { PortfolioItem } from "@/lib/schemas";
import { categoryLabel } from "@/content/portfolio";
import { MediaOr } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Badge";

/** Large cinematic card with scroll parallax. */
export function FeaturedHero({ p }: { p: PortfolioItem }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <Link ref={ref} href={`/portfolio/${p.slug}`} data-cursor="View" className="group relative block aspect-[16/10] overflow-hidden rounded-[24px] border border-[var(--line)] md:aspect-[21/9]">
      <motion.div className="absolute inset-[-10%]" style={{ y }}>
        <MediaOr src={p.cover} alt={p.title} label="[Featured project cover]" className="transition-transform duration-1000 group-hover:scale-105" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-between gap-4 p-6 md:flex-row md:items-end md:p-10">
        <div>
          <Badge tone="gold">Featured</Badge>
          <h2 className="type-2 mt-4">{p.title}</h2>
          <p className="mt-2 text-[var(--muted)]">{p.client} · {p.year}</p>
        </div>
        <Badge>{categoryLabel(p.category)}</Badge>
      </div>
    </Link>
  );
}
