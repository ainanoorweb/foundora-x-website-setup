"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { portfolio, portfolioFilters } from "@/content/portfolio";
import type { PortfolioItem } from "@/lib/schemas";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { VideoLightbox } from "@/components/sections/VideoLightbox";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const PAGE = 9;

export function PortfolioBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const cat = params.get("category") ?? "all";
  const valid = portfolioFilters.some((f) => f.id === cat) ? cat : "all";
  const [shown, setShown] = useState(PAGE);
  const [video, setVideo] = useState<PortfolioItem | null>(null);

  const list = portfolio.filter((p) => valid === "all" || p.category === valid);
  const setCat = (id: string) => {
    setShown(PAGE);
    const q = new URLSearchParams(params.toString());
    if (id === "all") q.delete("category");
    else q.set("category", id);
    router.replace(`${pathname}${q.toString() ? `?${q}` : ""}`, { scroll: false });
  };

  return (
    <div>
      <LayoutGroup>
        <div className="sticky top-20 z-20 -mx-[clamp(20px,5vw,80px)] mb-10 overflow-x-auto px-[clamp(20px,5vw,80px)] py-3 [scrollbar-width:none]">
          <div className="glass inline-flex gap-1 rounded-full border border-[var(--line)] p-1" role="tablist" aria-label="Filter portfolio">
            {portfolioFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={valid === f.id}
                onClick={() => setCat(f.id)}
                className={cn("relative min-h-10 whitespace-nowrap rounded-full px-4 text-[14px] transition-colors", valid === f.id ? "text-white" : "text-[var(--muted)] hover:text-[var(--text)]")}
              >
                {valid === f.id && <motion.span layoutId="pf-pill" className="absolute inset-0 rounded-full bg-[var(--accent-strong)]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          <AnimatePresence mode="popLayout">
            {list.slice(0, shown).map((p) => (
              <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <ProjectCard p={p} onPlay={setVideo} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
      {list.length === 0 && <p className="py-20 text-center text-[var(--muted)]">No projects in this category yet.</p>}
      {shown < list.length && (
        <div className="mt-10 flex justify-center">
          <Button variant="secondary" onClick={() => setShown((s) => s + PAGE)}>Load more ({list.length - shown})</Button>
        </div>
      )}
      <VideoLightbox url={video?.videoUrl ?? (video ? "about:blank" : null)} title={video?.title ?? ""} onClose={() => setVideo(null)} />
    </div>
  );
}
