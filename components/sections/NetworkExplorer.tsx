"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { partners, partnerCategories, partnerDisplayName } from "@/content/partners";
import type { Partner, PartnerCategory } from "@/lib/schemas";
import { usePrefs } from "@/components/layout/Providers";
import { Chip } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { NODE_COLORS } from "@/components/three/NetworkGlobe";

const NetworkGlobe = dynamic(() => import("@/components/three/NetworkGlobe"), { ssr: false, loading: () => <GlobeStatic /> });

function GlobeStatic() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      <circle cx="200" cy="200" r="150" fill="none" stroke="var(--line-strong)" />
      <ellipse cx="200" cy="200" rx="150" ry="50" fill="none" stroke="var(--line)" />
      <ellipse cx="200" cy="200" rx="60" ry="150" fill="none" stroke="var(--line)" />
      {partners.map((p, i) => {
        const a = (i / partners.length) * Math.PI * 2;
        const r = 90 + ((i * 29) % 55);
        return <circle key={p.id} cx={200 + Math.cos(a) * r} cy={200 + Math.sin(a) * r * 0.85} r="5" fill={NODE_COLORS[p.category]} />;
      })}
    </svg>
  );
}

/** Interactive 3D node network with legend filters and hover tooltips. */
export function NetworkExplorer({ className, legend = true }: { className?: string; legend?: boolean }) {
  const { reduced } = usePrefs();
  const [active, setActive] = useState<Set<PartnerCategory>>(new Set(["manufacturer", "supplier", "packaging", "courier"]));
  const [tip, setTip] = useState<{ p: Partner; x: number; y: number } | null>(null);
  const toggle = (c: PartnerCategory) =>
    setActive((s) => {
      const n = new Set(s);
      if (n.has(c)) n.delete(c);
      else n.add(c);
      return n.size ? n : s;
    });

  return (
    <div className={cn("relative", className)}>
      <div className="relative aspect-square w-full" data-cursor="Hover">
        {reduced ? <GlobeStatic /> : <NetworkGlobe partners={partners} active={active} onHover={(p, e) => setTip(p && e ? { p, x: e.x, y: e.y } : null)} />}
      </div>
      {tip && (
        <div className="glass pointer-events-none fixed z-[60] w-64 rounded-2xl border border-[var(--line)] p-4 text-[13px]" style={{ left: tip.x + 16, top: tip.y + 16 }} role="tooltip">
          <p className="mono text-[10px]" style={{ color: NODE_COLORS[tip.p.category] }}>{partnerCategories[tip.p.category].title}</p>
          <p className="mt-1 font-display text-[16px] font-semibold">{partnerDisplayName(tip.p)}</p>
          <p className="mt-1 text-[var(--muted)]">{tip.p.city} · {tip.p.niches.join(", ")}</p>
          {tip.p.placeholder && <p className="mono mt-2 text-[9.5px] text-[var(--gold)]">Placeholder entry</p>}
        </div>
      )}
      {legend && (
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter nodes by category">
          {(Object.keys(partnerCategories) as PartnerCategory[]).map((c) => (
            <Chip key={c} active={active.has(c)} onClick={() => toggle(c)}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: NODE_COLORS[c] }} />
              {partnerCategories[c].plural}
              <span className="mono text-[10px] text-[var(--muted)]">{partners.filter((p) => p.category === c).length}</span>
            </Chip>
          ))}
        </div>
      )}
    </div>
  );
}
