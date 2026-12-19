"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";
import { teaser, scoreNiches } from "@/content/questionnaire";
import { setStore, store } from "@/lib/store";
import { Icon } from "@/components/ui/Icon";
import { XMark } from "@/components/ui/Logo";
import { Chip } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/* ---------------- 01 Spark: thought chips ---------------- */
export function ThoughtChips() {
  const spots = [
    [-38, -30], [30, -36], [-44, 8], [40, 4], [-26, 34], [24, 36], [-6, -44], [8, 44],
  ];
  return (
    <div className="relative h-full w-full" aria-hidden>
      {site.thoughtChips.map((c, i) => (
        <span
          key={c}
          data-chip
          data-x={spots[i % spots.length][0]}
          data-y={spots[i % spots.length][1]}
          className="glass absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--line-strong)] px-4 py-2 text-[14px] text-[var(--text)]"
          style={{ transform: `translate(calc(-50% + ${spots[i % spots.length][0]}vmin), calc(-50% + ${spots[i % spots.length][1]}vmin))` }}
        >
          {c}
        </span>
      ))}
      <span className="core-static absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#efeaff] shadow-[0_0_60px_20px_var(--accent)]" />
    </div>
  );
}

/* ---------------- 02 Niche: 3-question teaser ---------------- */
export function NicheTeaser() {
  const [a, setA] = useState<{ interest?: string; budget?: string; where?: string }>({});
  const done = a.interest && a.budget && a.where;
  const result = done ? scoreNiches({ interests: [a.interest!], budget: a.budget, where: a.where }, 1)[0] : null;
  const groups: { key: keyof typeof a; label: string; options: { value: string; label: string }[] }[] = [
    { key: "interest", label: "Interest", options: teaser.interest },
    { key: "budget", label: "Budget", options: teaser.budget },
    { key: "where", label: "Sell", options: teaser.where },
  ];
  return (
    <div className="card glass p-5 md:p-6">
      <p className="mono mb-4 text-[10.5px] text-[var(--muted)]">Try it · 3 quick questions</p>
      <div className="space-y-4">
        {groups.map((g) => (
          <fieldset key={g.key}>
            <legend className="mb-2 text-[13px] text-[var(--muted)]">{g.label}</legend>
            <div className="flex flex-wrap gap-1.5">
              {g.options.map((o) => (
                <Chip key={o.value} active={a[g.key] === o.value} onClick={() => setA((p) => ({ ...p, [g.key]: o.value }))} className="min-h-10 px-3.5 py-1.5 text-[13px]">
                  {o.label}
                </Chip>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {result && (
          <motion.div key={result.niche} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 rounded-2xl border border-[color-mix(in_oklab,var(--accent-2)_40%,transparent)] bg-[color-mix(in_oklab,var(--accent-2)_7%,transparent)] p-4" aria-live="polite">
            <p className="text-[13px] text-[var(--muted)]">Your journey could start in:</p>
            <p className="mt-1 font-display text-[22px] font-semibold">{result.niche}</p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">{result.why}</p>
            <Link href="/start" className="mt-3 inline-flex min-h-10 items-center gap-2 text-[14px] text-[var(--accent-2)] hover:underline">
              Take the full questionnaire <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-4 text-[12px] text-[var(--muted)]">Simple, transparent rules. No AI guesswork.</p>
    </div>
  );
}

export function ConstellationStatic() {
  const pts = Array.from({ length: 60 }, (_, i) => [((i * 73) % 100) * 3.6 + 20, ((i * 37) % 100) * 2.6 + 20]);
  const path = [3, 17, 29, 41, 52].map((i) => pts[i]);
  return (
    <svg viewBox="0 0 400 300" className="core-static h-auto w-full max-w-lg" aria-hidden>
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 2.2 : 1.3} fill={i % 3 === 0 ? "var(--accent-2)" : "var(--accent)"} opacity="0.8" />)}
      <polyline points={path.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--accent-2)" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------------- 03 Product: source / make toggle ---------------- */
export function ProductToggle() {
  const [mode, setMode] = useState(store.productMode > 0.5 ? "make" : "source");
  const set = (m: "source" | "make") => {
    setMode(m);
    setStore({ productMode: m === "make" ? 1 : 0 });
  };
  return (
    <div className="mt-8 inline-flex rounded-full border border-[var(--line-strong)] p-1" role="radiogroup" aria-label="How the product is made">
      {(["source", "make"] as const).map((m) => (
        <button
          key={m}
          role="radio"
          aria-checked={mode === m}
          onClick={() => set(m)}
          className={cn("relative min-h-11 rounded-full px-5 text-[14px] transition-colors", mode === m ? "text-white" : "text-[var(--muted)] hover:text-[var(--text)]")}
        >
          {mode === m && <motion.span layoutId="pt-pill" className="absolute inset-0 rounded-full bg-[var(--accent-strong)]" />}
          <span className="relative">{m === "source" ? "Source it" : "Make it"}</span>
        </button>
      ))}
    </div>
  );
}

export function SupplierNode() {
  return (
    <div className="pointer-events-none absolute right-[6%] top-[14%] hidden items-center gap-2 md:flex" aria-hidden>
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--accent)]" />
      </span>
      <span className="mono text-[10.5px] text-[var(--muted)]">Supplier node · Network</span>
    </div>
  );
}

export function BoxStatic({ wrapped = false }: { wrapped?: boolean }) {
  return (
    <svg viewBox="0 0 300 300" className="core-static h-auto w-[min(70%,340px)]" aria-hidden>
      <path d="M150 40 260 95v120L150 270 40 215V95z" fill={wrapped ? "#5b3df0" : "#2a2f45"} stroke="var(--accent-2)" strokeWidth="1.5" />
      <path d="M40 95 150 150 260 95M150 150v120" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" opacity="0.7" />
      {wrapped && <rect x="70" y="160" width="60" height="50" transform="skewY(27)" fill="#f2f0ea" opacity="0.9" />}
    </svg>
  );
}

/* ---------------- 04 Packaging: drag to rotate ---------------- */
export function DragPad() {
  const start = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, dx: store.drag.x, dy: store.drag.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    setStore({ drag: { x: start.current.dx + (e.clientX - start.current.x) * 0.01, y: Math.max(-1, Math.min(1, start.current.dy + (e.clientY - start.current.y) * 0.01)) } });
  };
  const onUp = () => (start.current = null);
  const onKey = (e: React.KeyboardEvent) => {
    const step = 0.25;
    if (e.key === "ArrowLeft") setStore({ drag: { ...store.drag, x: store.drag.x - step } });
    else if (e.key === "ArrowRight") setStore({ drag: { ...store.drag, x: store.drag.x + step } });
    else if (e.key === "ArrowUp") setStore({ drag: { ...store.drag, y: store.drag.y - step } });
    else if (e.key === "ArrowDown") setStore({ drag: { ...store.drag, y: store.drag.y + step } });
    else return;
    e.preventDefault();
  };
  return (
    <div
      role="slider"
      aria-label="Rotate the package (drag, or use arrow keys)"
      aria-valuenow={0}
      tabIndex={0}
      data-cursor="Drag"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      className="webgl-only absolute left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 touch-none rounded-full"
    >
      <span className="mono pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[10.5px] text-[var(--muted)]">← Drag to rotate →</span>
    </div>
  );
}

/* ---------------- 05 Brand: identity grid ---------------- */
export function BrandGrid() {
  const items = [
    { k: "logo", cls: "left-[2%] top-[6%] w-[30%] aspect-square", node: (<div className="flex h-full items-center justify-center"><XMark className="h-1/2 w-1/2" /></div>) },
    { k: "colors", cls: "right-[2%] top-[6%] w-[30%] aspect-square", node: (
      <div className="grid h-full grid-cols-2 gap-1.5 p-3">
        {["var(--accent)", "var(--accent-2)", "var(--gold)", "var(--text)"].map((c) => <span key={c} className="rounded-lg" style={{ background: c }} />)}
      </div>) },
    { k: "type", cls: "left-[2%] bottom-[6%] w-[30%] aspect-square", node: (
      <div className="flex h-full flex-col justify-between p-4"><span className="font-display text-[clamp(28px,3.4vw,52px)] font-bold leading-none">Aa</span><span className="mono text-[9px] text-[var(--muted)]">Display · Body · Mono</span></div>) },
    { k: "card", cls: "right-[2%] bottom-[18%] w-[34%] aspect-[1.7]", node: (
      <div className="flex h-full flex-col justify-between p-3"><XMark className="h-5 w-5" /><div><div className="h-1.5 w-2/3 rounded bg-[var(--text)] opacity-70" /><div className="mt-1 h-1 w-1/2 rounded bg-[var(--muted)] opacity-60" /></div></div>) },
    { k: "letter", cls: "right-[10%] bottom-[2%] w-[22%] aspect-[0.72] hidden md:block", node: (
      <div className="flex h-full flex-col gap-1 p-2.5"><XMark className="h-3 w-3" />{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-1 rounded bg-[var(--muted)] opacity-40" style={{ width: `${90 - i * 9}%` }} />)}</div>) },
  ];
  return (
    <div className="absolute inset-[4%] md:inset-[8%]" aria-label="Brand identity elements: logo mark, colour palette, typography, business card and letterhead" role="img">
      {items.map((it) => (
        <div key={it.k} data-brand-el className={cn("card absolute overflow-hidden shadow-[0_20px_60px_-30px_rgba(0,0,0,0.6)]", it.cls)}>
          {it.node}
        </div>
      ))}
    </div>
  );
}

/* ---------------- 06 Launch: device frames ---------------- */
export function Devices() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (store.reducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${-y * 10}deg`);
    ref.current.style.setProperty("--ry", `${x * 12}deg`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className="relative h-[min(70vh,560px)] w-full [perspective:1200px]" role="img" aria-label="Device mockups: a website on desktop, an Instagram grid on phone, and a search results page on tablet">
      <div className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d]" style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))" }}>
        {/* Desktop: website */}
        <div data-device className="card absolute left-[4%] top-[12%] w-[74%] overflow-hidden p-0 shadow-2xl">
          <div className="flex gap-1.5 border-b border-[var(--line)] px-3 py-2">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[var(--line-strong)]" />)}</div>
          <div className="aspect-[16/10] bg-[var(--surface-2)] p-[5%]">
            <div className="flex items-center justify-between"><XMark className="h-4 w-4" /><div className="flex gap-2">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-6 rounded bg-[var(--muted)] opacity-40" />)}</div></div>
            <div className="mt-[8%] h-3 w-2/3 rounded bg-[var(--text)] opacity-80" />
            <div className="mt-2 h-3 w-1/2 rounded bg-[var(--text)] opacity-80" />
            <div className="mt-4 h-2 w-24 rounded-full bg-[var(--accent)]" />
            <div className="mt-[6%] grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded-lg bg-[color-mix(in_oklab,var(--accent)_25%,var(--surface))]" />)}</div>
          </div>
        </div>
        {/* Tablet: search results */}
        <div data-device className="card absolute bottom-[4%] left-0 w-[38%] p-3 shadow-2xl" style={{ transform: "translateZ(40px)" }}>
          <div className="mb-2 flex items-center gap-2 rounded-full border border-[var(--line)] px-2 py-1"><Icon name="search" className="h-3 w-3" /><span className="h-1.5 w-2/3 rounded bg-[var(--muted)] opacity-40" /></div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="mb-2">
              <div className={cn("h-2 rounded", i === 0 ? "w-3/4 bg-[var(--accent-2)]" : "w-2/3 bg-[var(--accent-text)] opacity-60")} />
              <div className="mt-1 h-1.5 w-full rounded bg-[var(--muted)] opacity-30" />
            </div>
          ))}
          <span className="mono text-[8px] text-[var(--accent-2)]">#1 · your brand</span>
        </div>
        {/* Phone: Instagram grid */}
        <div data-device className="card absolute bottom-0 right-[2%] w-[26%] rounded-[24px] p-2 shadow-2xl" style={{ transform: "translateZ(80px)" }}>
          <div className="mb-2 flex items-center gap-2 px-1"><span className="h-6 w-6 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)]" /><span className="h-1.5 w-1/2 rounded bg-[var(--muted)] opacity-50" /></div>
          <div className="grid grid-cols-3 gap-0.5">
            {Array.from({ length: 9 }).map((_, i) => <div key={i} className="aspect-square" style={{ background: `color-mix(in oklab, ${["var(--accent)", "var(--accent-2)", "var(--gold)"][i % 3]} ${20 + (i % 4) * 12}%, var(--surface-2))` }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 07 Sales: chat mockup + funnel ---------------- */
export function SalesChat() {
  const s = site.salesSample;
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-[1.3fr_1fr]">
      <div className="card overflow-hidden" role="img" aria-label={`Sample WhatsApp-style client report${s.placeholder ? " (sample values)" : ""}`}>
        <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[color-mix(in_oklab,#1f9d55_18%,var(--surface))] px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)]"><XMark className="h-4 w-4" /></span>
          <div><p className="text-[14px] font-medium">Foundora X · Account team</p><p className="text-[11px] text-[var(--muted)]">online</p></div>
        </div>
        <div className="space-y-2 p-3 text-[13px]">
          <div data-msg className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[var(--surface-2)] px-3 py-2">
            <p className="mono mb-1 text-[9.5px] text-[var(--accent-2)]">This week&apos;s content plan</p>
            <ul className="space-y-0.5 text-[var(--muted)]">{s.weeklyPlan.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
          <div data-msg className="ml-auto max-w-[60%] rounded-2xl rounded-tr-sm bg-[color-mix(in_oklab,#1f9d55_30%,var(--surface))] px-3 py-2">Approved ✅</div>
          <div data-msg className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[var(--surface-2)] px-3 py-2">
            <p className="mono mb-2 text-[9.5px] text-[var(--gold)]">Monthly report {s.placeholder && "· sample"}</p>
            <div className="grid grid-cols-2 gap-2">
              {s.report.map((r) => (
                <div key={r.label} className="rounded-xl border border-[var(--line)] p-2">
                  <p className="text-[10.5px] text-[var(--muted)]">{r.label}</p>
                  <p className="font-display text-[17px] font-semibold">{r.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div data-msg className="ml-auto max-w-[70%] rounded-2xl rounded-tr-sm bg-[color-mix(in_oklab,#1f9d55_30%,var(--surface))] px-3 py-2">Let&apos;s scale the winning ad 🚀</div>
        </div>
      </div>
      <div className="card flex flex-col justify-center gap-2 p-4" role="img" aria-label="Lead funnel: reach, leads, orders">
        <p className="mono mb-1 text-[10px] text-[var(--muted)]">Lead funnel {s.placeholder && "· sample"}</p>
        {s.funnel.map((f, i) => (
          <div key={f.label} data-funnel className="mx-auto flex items-center justify-between rounded-xl px-3 py-3 text-[13px]" style={{ width: `${100 - i * 18}%`, background: `color-mix(in oklab, var(--accent) ${40 - i * 10}%, var(--surface-2))` }}>
            <span>{f.label}</span>
            <span className="font-display font-semibold">{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
