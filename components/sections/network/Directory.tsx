"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Partner, PartnerCategory } from "@/lib/schemas";
import { partnerCategories, partnerDisplayName } from "@/content/partners";
import { Input, Label, Select } from "@/components/ui/Field";
import { Badge, Chip } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Drawer } from "@/components/ui/Drawer";
import { ButtonLink } from "@/components/ui/Button";
import { MediaOr, Placeholder } from "@/components/ui/Placeholder";
import { cn } from "@/lib/utils";

const MOQ = [
  { id: "any", label: "Any MOQ", test: () => true },
  { id: "lt100", label: "Under 100", test: (m: number | null) => m !== null && m < 100 },
  { id: "100-500", label: "100 – 500", test: (m: number | null) => m !== null && m >= 100 && m <= 500 },
  { id: "gt500", label: "Over 500", test: (m: number | null) => m !== null && m > 500 },
];

function PartnerBadge({ p, size = "md" }: { p: Partner; size?: "md" | "lg" }) {
  if (p.public && p.logo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.logo} alt={`${p.name} logo`} className={size === "lg" ? "h-16 w-16 rounded-2xl object-contain" : "h-12 w-12 rounded-xl object-contain"} />;
  return (
    <span className={cn("flex items-center justify-center rounded-xl border border-[var(--line-strong)] font-mono text-[11px]", size === "lg" ? "h-16 w-16" : "h-12 w-12")} style={{ color: partnerCategories[p.category].color }} aria-hidden>
      {p.id.toUpperCase().slice(0, 3)}
    </span>
  );
}

export function Directory({ items, category }: { items: Partner[]; category: PartnerCategory }) {
  const [q, setQ] = useState("");
  const [niche, setNiche] = useState("all");
  const [city, setCity] = useState("all");
  const [moq, setMoq] = useState("any");
  const [verified, setVerified] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [open, setOpen] = useState<Partner | null>(null);

  const niches = useMemo(() => {
    const m = new Map<string, number>();
    items.forEach((p) => p.niches.forEach((n) => m.set(n, (m.get(n) ?? 0) + 1)));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [items]);
  const cities = useMemo(() => [...new Set(items.map((p) => p.city))].sort(), [items]);

  const filtered = items.filter((p) => {
    const text = `${partnerDisplayName(p)} ${p.city} ${p.niches.join(" ")} ${p.capabilities.join(" ")}`.toLowerCase();
    return (
      (!q || text.includes(q.toLowerCase())) &&
      (niche === "all" || p.niches.includes(niche)) &&
      (city === "all" || p.city === city) &&
      MOQ.find((m) => m.id === moq)!.test(p.moq) &&
      (!verified || p.verified)
    );
  });
  const reset = () => { setQ(""); setNiche("all"); setCity("all"); setMoq("any"); setVerified(false); };
  const cat = partnerCategories[category];

  return (
    <div>
      {/* Niche clusters */}
      {niches.length > 0 && (
        <div className="mb-10">
          <p className="mono mb-3 text-[var(--muted)]">Niche clusters</p>
          <div className="flex flex-wrap gap-2">
            <Chip active={niche === "all"} onClick={() => setNiche("all")}>All <span className="mono text-[10px]">{items.length}</span></Chip>
            {niches.map(([n, c]) => (
              <Chip key={n} active={niche === n} onClick={() => setNiche(niche === n ? "all" : n)}>{n} <span className="mono text-[10px]">{c}</span></Chip>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card grid gap-4 p-5 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <Label htmlFor="dir-q">Search</Label>
          <div className="relative">
            <Icon name="search" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <Input id="dir-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${cat.plural.toLowerCase()}`} className="pl-11" />
          </div>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="dir-city">City</Label>
          <Select id="dir-city" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">All cities</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </Select>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="dir-moq">MOQ</Label>
          <Select id="dir-moq" value={moq} onChange={(e) => setMoq(e.target.value)}>
            {MOQ.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </Select>
        </div>
        <div className="md:col-span-2">
          <label className="flex min-h-12 cursor-pointer items-center gap-3 text-[14px]">
            <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} className="h-5 w-5" />
            Verified only
          </label>
        </div>
        <div className="flex gap-1 md:col-span-2 md:justify-end" role="group" aria-label="View">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={`${v} view`} className={cn("flex h-12 w-12 items-center justify-center rounded-full border", view === v ? "border-[var(--accent)] text-[var(--text)]" : "border-[var(--line)] text-[var(--muted)]")}>
              <Icon name={v === "grid" ? "grid" : "list"} />
            </button>
          ))}
        </div>
      </div>

      <p className="mono mb-6 mt-8 text-[var(--muted)]" aria-live="polite">{filtered.length} result{filtered.length === 1 ? "" : "s"}</p>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center gap-4 px-6 py-20 text-center">
          <Icon name="search" className="h-8 w-8 text-[var(--muted)]" />
          <p className="type-3">{items.length === 0 ? `${cat.plural} are being onboarded.` : "No partners match these filters."}</p>
          <p className="max-w-md text-[var(--muted)]">{items.length === 0 ? "Tell us what you need and we'll match you through the Network." : "Try clearing a filter, or ask us directly: we know more partners than we list publicly."}</p>
          {items.length > 0 ? <button type="button" onClick={reset} className="mono min-h-11 text-[var(--accent-2)]">Clear filters</button> : <ButtonLink href="/contact">Tell us what you need</ButtonLink>}
        </div>
      ) : (
        <motion.ul layout className={cn(view === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3")}>
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4 }}>
                <button type="button" onClick={() => setOpen(p)} data-cursor="Open" className={cn("card group flex h-full w-full gap-5 p-5 text-left transition-colors hover:border-[var(--line-strong)]", view === "grid" ? "flex-col" : "flex-row items-center")}>
                  <div className="flex items-start justify-between gap-4">
                    <PartnerBadge p={p} />
                    {view === "grid" && p.verified && <Badge tone="teal"><Icon name="verified" className="h-3.5 w-3.5" />Verified</Badge>}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="mono text-[10px]" style={{ color: cat.color }}>{cat.title} · {p.city}</p>
                    <h3 className="mt-1 font-display text-[19px] font-semibold">{partnerDisplayName(p)}</h3>
                    <p className="mt-1 text-[14px] text-[var(--muted)]">{p.niches.join(" · ")}</p>
                    {view === "grid" && <p className="mt-3 text-[13px] text-[var(--muted)]">{p.capabilities.join(", ")}</p>}
                  </div>
                  <div className={cn("flex items-center gap-2", view === "grid" ? "mt-auto justify-between" : "")}>
                    <span className="mono text-[10.5px] text-[var(--muted)]">MOQ {p.moq ?? "—"}</span>
                    {p.placeholder && <Badge tone="ph">Placeholder</Badge>}
                    {view === "list" && p.verified && <Badge tone="teal">Verified</Badge>}
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open ? partnerDisplayName(open) : ""}>
        {open && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <PartnerBadge p={open} size="lg" />
              <div>
                <p className="mono text-[10.5px]" style={{ color: cat.color }}>{cat.title} · {open.city}</p>
                {open.verified ? <Badge tone="teal" className="mt-2"><Icon name="verified" className="h-3.5 w-3.5" />Verified by Foundora X</Badge> : <Badge className="mt-2">Verification pending</Badge>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(open.photos.length ? open.photos : [null, null]).map((src, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl">
                  <MediaOr src={src} alt={`${partnerDisplayName(open)} photo ${i + 1}`} label={`[Partner photo ${i + 1}]`} />
                </div>
              ))}
            </div>
            <dl className="grid grid-cols-2 gap-4 text-[15px]">
              <div><dt className="mono text-[10.5px] text-[var(--muted)]">Niches</dt><dd className="mt-1">{open.niches.join(", ")}</dd></div>
              <div><dt className="mono text-[10.5px] text-[var(--muted)]">MOQ</dt><dd className="mt-1">{open.moq ?? "—"}</dd></div>
              <div><dt className="mono text-[10.5px] text-[var(--muted)]">Capabilities</dt><dd className="mt-1">{open.capabilities.join(", ")}</dd></div>
              <div><dt className="mono text-[10.5px] text-[var(--muted)]">In the Network since</dt><dd className="mt-1">{open.since ?? "—"}</dd></div>
            </dl>
            <p className="text-[14px] text-[var(--muted)]">Partners work with founders through Foundora X. We coordinate specs, samples, pricing and quality, so direct contact details are not shown.</p>
            <ButtonLink href={`/contact?partner=${open.id}`} className="w-full">Work with this partner via Foundora X</ButtonLink>
            {!open.public && <Placeholder label="Name kept private at the partner's request" className="h-12 rounded-xl" mark={false} />}
          </div>
        )}
      </Drawer>
    </div>
  );
}
