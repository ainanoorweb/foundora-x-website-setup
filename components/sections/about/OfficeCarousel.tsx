"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { MediaOr } from "@/components/ui/Placeholder";
import { Icon } from "@/components/ui/Icon";

export function OfficeCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" tabIndex={0} role="region" aria-label="Office photos" data-cursor="Drag">
        {site.officePhotos.map((p, i) => (
          <div key={i} className="aspect-[4/3] w-[80%] shrink-0 snap-start overflow-hidden rounded-[20px] sm:w-[45%]">
            <MediaOr src={p.src} alt={p.alt} label={p.alt} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => scroll(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)]" aria-label="Previous photos"><Icon name="arrow" className="h-4 w-4 rotate-180" /></button>
        <button type="button" onClick={() => scroll(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)]" aria-label="Next photos"><Icon name="arrow" className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
