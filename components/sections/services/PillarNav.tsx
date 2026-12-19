"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky side navigation that highlights the pillar in view. */
export function PillarNav({ items }: { items: { id: string; title: string; count: number }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("pillar-", ""))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(`pillar-${i.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Service pillars" className="lg:sticky lg:top-32">
      <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:pb-0">
        {items.map((i, n) => (
          <li key={i.id}>
            <a
              href={`#pillar-${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={cn(
                "flex min-h-12 items-center gap-4 whitespace-nowrap rounded-full border px-5 transition-colors lg:rounded-2xl",
                active === i.id ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-[var(--text)]" : "border-transparent text-[var(--muted)] hover:text-[var(--text)]",
              )}
            >
              <span className="mono text-[10.5px]">{String(n + 1).padStart(2, "0")}</span>
              <span className="font-display text-[18px] font-semibold">{i.title}</span>
              <span className="mono ml-auto text-[10px] opacity-70">{i.count}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
