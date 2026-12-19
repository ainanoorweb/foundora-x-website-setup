"use client";

import { useRef, useState } from "react";
import { MediaOr } from "@/components/ui/Placeholder";

/** Draggable before/after image slider (mouse, touch and keyboard). */
export function BeforeAfter({ before, after, label }: { before: string | null; after: string | null; label: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const move = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] touch-none select-none overflow-hidden rounded-[20px] border border-[var(--line)]"
      data-cursor="Drag"
      onPointerDown={(e) => { drag.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => (drag.current = false)}
    >
      <div className="absolute inset-0"><MediaOr src={after} alt={`${label}: after`} label="[After image]" /></div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><MediaOr src={before} alt={`${label}: before`} label="[Before image]" /></div>
      <div className="absolute inset-y-0 w-px bg-[var(--text)]" style={{ left: `${pos}%` }} aria-hidden />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
        }}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-[12px]"
        style={{ left: `${pos}%` }}
      >
        ⟷
      </div>
      <span className="mono absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] text-white">Before</span>
      <span className="mono absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] text-white">After</span>
    </div>
  );
}
