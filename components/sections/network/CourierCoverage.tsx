"use client";

import { useState } from "react";
import { partnersBy, partnerDisplayName } from "@/content/partners";
import { PakistanMap } from "@/components/sections/PakistanMap";
import { Chip } from "@/components/ui/Badge";

const COLORS = ["var(--accent-2)", "var(--accent)", "var(--gold)", "var(--text)"];

export function CourierCoverage() {
  const couriers = partnersBy("courier");
  const [on, setOn] = useState<string[]>(couriers.map((c) => c.id));
  const active = couriers.filter((c) => on.includes(c.id));
  const highlight = [...new Set(active.flatMap((c) => c.courier?.coverage ?? []))];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="relative lg:col-span-7">
        <div className="relative mx-auto max-w-[560px]">
          <PakistanMap
            highlight={highlight}
            routeSets={active.map((c) => ({ id: c.id, cities: c.courier?.coverage ?? [], color: COLORS[couriers.indexOf(c) % COLORS.length] }))}
            title="Courier partner coverage map"
          />
        </div>
      </div>
      <div className="lg:col-span-5">
        <p className="mono mb-4 text-[var(--muted)]">Toggle courier partners</p>
        <div className="flex flex-col gap-2" role="group" aria-label="Courier partners">
          {couriers.map((c, i) => (
            <Chip key={c.id} active={on.includes(c.id)} onClick={() => setOn((s) => (s.includes(c.id) ? s.filter((x) => x !== c.id) : [...s, c.id]))} className="justify-between">
              <span className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />{partnerDisplayName(c)}</span>
              <span className="mono text-[10px]">{c.courier?.coverage.length ?? 0} cities</span>
            </Chip>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-[var(--muted)]">Highlighted cities are covered by at least one selected partner.</p>
      </div>
    </div>
  );
}
