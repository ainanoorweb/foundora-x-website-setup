"use client";

import { useState } from "react";

/** Dev banner listing placeholder content. Hidden when NEXT_PUBLIC_SHOW_PLACEHOLDER_BANNER=false. */
export function PlaceholderBanner({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(false);
  if (closed || items.length === 0) return null;
  return (
    <div className="fixed bottom-5 left-5 z-[46] max-w-[min(420px,calc(100vw-110px))] text-[13px]">
      <div className="glass rounded-2xl border border-dashed border-[var(--gold)] px-4 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mono min-h-9 text-left text-[10.5px] text-[var(--gold)]">
            Placeholder content: {items.length} areas {open ? "▲" : "▼"}
          </button>
          <button type="button" onClick={() => setClosed(true)} className="mono min-h-9 text-[10.5px] text-[var(--muted)]" aria-label="Dismiss placeholder banner">Hide</button>
        </div>
        {open && (
          <ul className="mt-2 list-disc space-y-1 pb-1 pl-5 text-[var(--muted)]">
            {items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
