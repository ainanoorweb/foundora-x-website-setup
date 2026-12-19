"use client";

import { forwardRef } from "react";
import { MAP_H, MAP_W, PAKISTAN_PATH, project, routePath } from "@/lib/geo";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** City names to highlight (others dimmed). Undefined = all. */
  highlight?: string[];
  /** Draw route lines from the hub to these cities. */
  routes?: string[];
  routeColor?: string;
  showLabels?: boolean;
  title?: string;
  children?: React.ReactNode;
  /** Several coloured route sets (e.g. courier coverage). */
  routeSets?: { id: string; cities: string[]; color: string }[];
};

/** Simplified outline of Pakistan with city dots and curved routes from the fulfilment hub. */
export const PakistanMap = forwardRef<SVGSVGElement, Props>(function PakistanMap(
  { className, highlight, routes = [], routeColor = "var(--accent-2)", showLabels = true, title = "Map of Pakistan with delivery cities", children, routeSets },
  ref,
) {
  const hub = site.deliveryCities.find((c) => c.hub) ?? site.deliveryCities[0];
  const hubXY = project(hub.lon, hub.lat);
  return (
    <svg ref={ref} viewBox={`0 0 ${MAP_W} ${MAP_H}`} className={cn("h-auto w-full", className)} role="img" aria-label={title}>
      <defs>
        <radialGradient id="map-dot">
          <stop offset="0" stopColor={routeColor} stopOpacity="0.9" />
          <stop offset="1" stopColor={routeColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={PAKISTAN_PATH} fill="color-mix(in oklab, var(--text) 4%, transparent)" stroke="var(--line-strong)" strokeWidth="1.2" strokeLinejoin="round" />
      {(routeSets ?? [{ id: "main", cities: routes, color: routeColor }]).map((set, si) =>
        set.cities.map((name) => {
          const c = site.deliveryCities.find((x) => x.name === name);
          if (!c || c === hub) return null;
          const a = project(c.lon, c.lat);
          return (
            <path
              key={`${set.id}-${name}`}
              data-route={name}
              d={routePath([hubXY[0] + si * 3, hubXY[1] + si * 3], a)}
              fill="none"
              stroke={set.color}
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
              style={{ filter: `drop-shadow(0 0 4px ${set.color})` }}
            />
          );
        }),
      )}
      {site.deliveryCities.map((c) => {
        const [x, y] = project(c.lon, c.lat);
        const on = !highlight || highlight.includes(c.name) || c.hub;
        return (
          <g key={c.name} opacity={on ? 1 : 0.25} style={{ transition: "opacity .4s" }}>
            {on && <circle cx={x} cy={y} r={c.hub ? 18 : 11} fill="url(#map-dot)" />}
            <circle cx={x} cy={y} r={c.hub ? 5 : 3.2} fill={c.hub ? "var(--gold)" : "var(--text)"} />
            {showLabels && (
              <text x={x + 9} y={y + 4} fontSize="12" fill="var(--muted)" fontFamily="var(--font-mono)" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {c.hub ? `${c.name} · Fulfilment` : c.name}
              </text>
            )}
          </g>
        );
      })}
      {children}
    </svg>
  );
});
