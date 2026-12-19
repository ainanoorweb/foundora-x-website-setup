"use client";

import { useState } from "react";
import { MediaOr } from "@/components/ui/Placeholder";
import { Drawer } from "@/components/ui/Drawer";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const list = images.length ? images : [null, null, null, null];
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {list.map((src, i) => (
          <button key={i} type="button" onClick={() => src && setOpen(i)} data-cursor={src ? "Open" : undefined} className={`overflow-hidden rounded-[16px] ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`} aria-label={src ? `Open image ${i + 1}` : `Image ${i + 1} placeholder`}>
            <MediaOr src={src} alt={`${title} image ${i + 1}`} label={`[Gallery image ${i + 1}]`} className="transition-transform duration-700 hover:scale-105" />
          </button>
        ))}
      </div>
      <Drawer open={open !== null} onClose={() => setOpen(null)} title={`${title} · ${open !== null ? open + 1 : ""}/${images.length}`} side="center">
        {open !== null && images[open] && (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[open]} alt={`${title} image ${open + 1}`} className="max-h-[70vh] w-full rounded-xl object-contain" />
            <div className="mt-4 flex justify-between">
              <button type="button" className="min-h-11 rounded-full border border-[var(--line-strong)] px-5" onClick={() => setOpen((o) => ((o ?? 0) - 1 + images.length) % images.length)}>Previous</button>
              <button type="button" className="min-h-11 rounded-full border border-[var(--line-strong)] px-5" onClick={() => setOpen((o) => ((o ?? 0) + 1) % images.length)}>Next</button>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
