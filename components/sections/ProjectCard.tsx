"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PortfolioItem } from "@/lib/schemas";
import { categoryLabel } from "@/content/portfolio";
import { MediaOr, Placeholder } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Badge";
import { XMark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function metricText(m: PortfolioItem["metrics"][number]) {
  const v = (n: number | null) => (n === null ? "[__]" : `${m.unit === "PKR" ? "PKR " : ""}${n.toLocaleString("en-PK")}${m.unit && m.unit !== "PKR" ? (m.unit === "x" ? "x" : ` ${m.unit}`) : ""}`);
  return { before: v(m.before), after: v(m.after) };
}

function SeoChart({ p }: { p: PortfolioItem }) {
  const pts = p.series.length > 1 ? p.series : null;
  const max = pts ? Math.max(...pts) : 1;
  const d = pts ? pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 100} ${40 - (v / max) * 36}`).join(" ") : "M0 36 C 30 34, 50 26, 70 18 S 95 6, 100 4";
  const m = p.metrics[0];
  return (
    <div className="flex h-full flex-col justify-between p-5">
      <svg viewBox="0 0 100 40" className="h-24 w-full overflow-visible" aria-hidden>
        <path d={d} fill="none" stroke="var(--accent-2)" strokeWidth="1.5" strokeDasharray={pts ? undefined : "2 2"} vectorEffect="non-scaling-stroke" />
      </svg>
      {m && (
        <div className="flex items-end justify-between">
          <div><p className="text-[12px] text-[var(--muted)]">{m.label}</p><p className="font-display text-[22px] font-semibold">{metricText(m).before} → <span className="text-[var(--accent-2)]">{metricText(m).after}</span></p></div>
          <span className="mono text-[10px] text-[var(--muted)]">{m.period}</span>
        </div>
      )}
      {!pts && <p className="mono text-[9.5px] text-[var(--gold)]">Sample curve · add real data in portfolio.ts</p>}
    </div>
  );
}

function MetricTiles({ p }: { p: PortfolioItem }) {
  return (
    <div className="grid h-full grid-cols-2 gap-2 p-4">
      {p.metrics.slice(0, 4).map((m) => (
        <div key={m.label} className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
          <p className="text-[11px] text-[var(--muted)]">{m.label}</p>
          <p className="font-display text-[17px] font-semibold">{metricText(m).after}</p>
          <p className="text-[10.5px] text-[var(--muted)]">from {metricText(m).before} · {m.period}</p>
        </div>
      ))}
    </div>
  );
}

function MockupStack() {
  const layers = [
    { label: "Envelope", r: -10, x: -30 },
    { label: "Letterhead", r: -4, x: -10 },
    { label: "Card", r: 4, x: 12 },
    { label: "Logo", r: 10, x: 32 },
  ];
  return (
    <div className="relative flex h-full items-center justify-center" aria-hidden>
      {layers.map((l, i) => (
        <div
          key={l.label}
          className="absolute flex aspect-[0.75] w-[34%] flex-col justify-between rounded-lg border border-[var(--line-strong)] bg-[var(--surface-2)] p-2 shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:translateX(var(--x))_rotate(var(--r))]"
          style={{ zIndex: i, ["--x" as string]: `${l.x * 2.2}%`, ["--r" as string]: `${l.r * 1.6}deg`, transform: `translateX(${l.x * 0.3}%) rotate(${l.r * 0.3}deg)` }}
        >
          <XMark className="h-3 w-3" />
          <span className="mono text-[8px] text-[var(--muted)]">{l.label}</span>
        </div>
      ))}
    </div>
  );
}

function MiniCarousel({ p }: { p: PortfolioItem }) {
  const imgs = p.gallery.slice(0, 3);
  return (
    <div className="flex h-full snap-x snap-mandatory gap-2 overflow-x-auto p-4 [scrollbar-width:none]" aria-label="Creatives">
      {(imgs.length ? imgs : [null, null, null]).map((src, i) => (
        <div key={i} className="aspect-[4/5] h-full shrink-0 snap-center overflow-hidden rounded-xl">
          <MediaOr src={src} alt={`${p.title} creative ${i + 1}`} label={`[Creative ${i + 1}]`} />
        </div>
      ))}
    </div>
  );
}

function DeviceFrame({ p }: { p: PortfolioItem }) {
  return (
    <div className="flex h-full items-center justify-center p-5">
      <div className="w-full overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface-2)]">
        <div className="flex gap-1 border-b border-[var(--line)] px-2 py-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-[var(--line-strong)]" />)}</div>
        <div className="relative h-32 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[300%] transition-transform duration-[3000ms] ease-linear group-hover:-translate-y-2/3">
            {p.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.cover} alt="" className="w-full" />
            ) : (
              <Placeholder label="[Website screenshot]" className="h-full" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ p }: { p: PortfolioItem }) {
  switch (p.category) {
    case "seo":
      return <SeoChart p={p} />;
    case "marketing":
      return <MetricTiles p={p} />;
    case "branding":
    case "stationery":
      return <MockupStack />;
    case "graphic-design":
    case "social":
      return <MiniCarousel p={p} />;
    case "websites":
      return <DeviceFrame p={p} />;
    case "video":
      return (
        <div className="relative h-full">
          <MediaOr src={p.cover} alt={p.title} label="[Video poster]" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent-strong)] text-white transition-transform duration-500 group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden><path d="M7 5v14l12-7z" /></svg>
          </span>
        </div>
      );
    default:
      return <MediaOr src={p.cover} alt={p.title} label="[Cover image]" className="transition-transform duration-700 group-hover:scale-105" />;
  }
}

export function ProjectCard({ p, className, onPlay }: { p: PortfolioItem; className?: string; onPlay?: (p: PortfolioItem) => void }) {
  const metric = p.metrics[0];
  const inner = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[var(--surface-2)]">
        <ProjectVisual p={p} />
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pb-1 pt-4">
        <div>
          <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em]">{p.title}</h3>
          <p className="mt-1 text-[14px] text-[var(--muted)]">{p.client} · {p.year}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge>{categoryLabel(p.category)}</Badge>
          {metric && <span className="mono text-[10px] text-[var(--accent-2)]">{metric.label}: {metricText(metric).after}</span>}
        </div>
      </div>
    </>
  );
  if (p.category === "video" && onPlay)
    return (
      <motion.button layout type="button" onClick={() => onPlay(p)} data-cursor="Play" className={cn("card group block w-full p-3 text-left", className)} aria-label={`Play ${p.title}`}>
        {inner}
      </motion.button>
    );
  return (
    <motion.div layout className={cn("h-full", className)}>
      <Link href={`/portfolio/${p.slug}`} data-cursor="View" className="card group block h-full p-3 transition-colors hover:border-[var(--line-strong)]">
        {inner}
      </Link>
    </motion.div>
  );
}
