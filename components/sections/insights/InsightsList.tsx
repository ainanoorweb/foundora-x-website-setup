"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PostMeta } from "@/lib/content";
import { Chip, Badge } from "@/components/ui/Badge";
import { MediaOr } from "@/components/ui/Placeholder";

export const CATEGORIES = ["Starting a brand", "Sourcing", "Packaging", "Marketing", "SEO", "E-commerce Pakistan"];

export function InsightsList({ posts }: { posts: PostMeta[] }) {
  const [cat, setCat] = useState("all");
  const [featured, ...rest] = posts;
  const list = (cat === "all" ? rest : posts.filter((p) => p.category === cat));
  if (!posts.length)
    return (
      <div className="card flex flex-col items-center gap-3 px-6 py-20 text-center">
        <p className="type-3">First articles coming soon.</p>
        <p className="max-w-md text-[var(--muted)]">Practical guides on starting, sourcing, packaging and selling in Pakistan. Subscribe in the footer to get them first.</p>
      </div>
    );
  return (
    <div>
      {featured && cat === "all" && (
        <Link href={`/insights/${featured.slug}`} data-cursor="Read" className="card group mb-14 grid overflow-hidden md:grid-cols-2">
          <div className="aspect-[16/10] overflow-hidden md:aspect-auto"><MediaOr src={featured.cover} alt="" label="[Featured post cover]" className="transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <div className="flex flex-wrap gap-2"><Badge tone="gold">Featured</Badge><Badge>{featured.category}</Badge>{!featured.published && <Badge tone="ph">Draft</Badge>}</div>
            <h2 className="type-2">{featured.title}</h2>
            <p className="text-[var(--muted)]">{featured.excerpt}</p>
            <p className="mono text-[var(--muted)]">{featured.readingTime} min read</p>
          </div>
        </Link>
      )}
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>All</Chip>
        {CATEGORIES.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
      </div>
      <motion.ul layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Link href={`/insights/${p.slug}`} data-cursor="Read" className="card group flex h-full flex-col p-3">
                <div className="aspect-[16/10] overflow-hidden rounded-[14px]"><MediaOr src={p.cover} alt="" label="[Post cover]" className="transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col gap-3 p-3 pt-5">
                  <div className="flex flex-wrap gap-2"><Badge>{p.category}</Badge>{!p.published && <Badge tone="ph">Draft</Badge>}</div>
                  <h3 className="font-display text-[21px] font-semibold leading-tight">{p.title}</h3>
                  <p className="text-[15px] text-[var(--muted)]">{p.excerpt}</p>
                  <p className="mono mt-auto text-[10.5px] text-[var(--muted)]">{p.readingTime} min read</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="py-10 text-center text-[var(--muted)]">No posts in this category yet.</p>}
    </div>
  );
}
