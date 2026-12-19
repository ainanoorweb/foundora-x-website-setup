"use client";

import { useState } from "react";
import { portfolio } from "@/content/portfolio";
import type { PortfolioItem } from "@/lib/schemas";
import { MediaOr } from "@/components/ui/Placeholder";
import { VideoLightbox } from "@/components/sections/VideoLightbox";
import { Marquee } from "@/components/motion/Marquee";

export function VideoReel() {
  const vids = portfolio.filter((p) => p.category === "video" || p.videoUrl);
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  if (!vids.length) return null;
  return (
    <>
      <Marquee speed={60}>
        {vids.map((v) => (
          <button key={v.slug} type="button" onClick={() => setOpen(v)} data-cursor="Play" className="group relative aspect-video w-[min(70vw,440px)] shrink-0 overflow-hidden rounded-[20px] border border-[var(--line)]" aria-label={`Play ${v.title}`}>
            <MediaOr src={v.cover} alt="" label="[Video poster]" className="transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute bottom-4 left-4 text-left">
              <span className="block font-display text-[18px] font-semibold">{v.title}</span>
              <span className="mono text-[10px] text-[var(--muted)]">{v.client}</span>
            </span>
          </button>
        ))}
      </Marquee>
      <VideoLightbox url={open ? open.videoUrl ?? "about:blank" : null} title={open?.title ?? ""} onClose={() => setOpen(null)} />
    </>
  );
}
