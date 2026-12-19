"use client";

import { useState } from "react";
import type { TeamMember } from "@/lib/schemas";
import { MediaOr } from "@/components/ui/Placeholder";
import { XMark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

/** Futuristic ID-badge card that flips (hover on desktop, tap / Enter / Space anywhere). */
export function TeamBadge({ m, code }: { m: TeamMember; code: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="group [perspective:1200px]">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${m.name}, ${m.role}. ${flipped ? "Showing quote; press to show badge" : "Press to show quote and fun fact"}`}
        className={cn(
          "relative block aspect-[0.68] w-full text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]",
          flipped ? "[transform:rotateY(180deg)]" : "[@media(hover:hover)]:group-hover:[transform:rotateY(180deg)]",
        )}
      >
        {/* Front */}
        <div className="card absolute inset-0 flex flex-col overflow-hidden p-4 [backface-visibility:hidden]">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[var(--line-strong)]" aria-hidden />
          <div className="flex items-center justify-between">
            <span className="mono text-[9.5px] text-[var(--muted)]">Access pass</span>
            <span className="relative overflow-hidden">
              <XMark className="h-6 w-6" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:animate-[shimmer_1.2s_ease]" aria-hidden />
            </span>
          </div>
          <div className="mt-3 aspect-square overflow-hidden rounded-xl">
            <MediaOr src={m.photo} alt={`${m.name}`} label="[Photo]" className="grayscale transition duration-500 group-hover:grayscale-0" />
          </div>
          <p className="mt-3 font-display text-[18px] font-semibold leading-tight">{m.name}</p>
          <p className="text-[13px] text-[var(--muted)]">{m.role}</p>
          <div className="mt-auto flex items-end justify-between pt-3">
            <span className="mono text-[11px] text-[var(--accent-2)]">{code}</span>
            <span className="flex gap-[2px]" aria-hidden>{Array.from({ length: 14 }).map((_, i) => <span key={i} className="h-5 bg-[var(--muted)] opacity-60" style={{ width: (i * 7) % 3 === 0 ? 2 : 1 }} />)}</span>
          </div>
        </div>
        {/* Back */}
        <div className="card absolute inset-0 flex flex-col justify-between bg-[color-mix(in_oklab,var(--accent)_14%,var(--surface))] p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="mono text-[9.5px] text-[var(--muted)]">{code} · {m.role}</span>
          <p className="font-display text-[18px] leading-snug">“{m.quote}”</p>
          {m.funFact && <p className="text-[13px] text-[var(--muted)]"><span className="mono text-[9.5px] text-[var(--gold)]">Fun fact · </span>{m.funFact}</p>}
        </div>
      </button>
    </div>
  );
}
