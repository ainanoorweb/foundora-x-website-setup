import { cn } from "@/lib/utils";

/**
 * Static rendering of the Core (used for reduced motion and when WebGL is unavailable).
 * Hidden by default; CSS shows it when html[data-motion=reduce] or html.no-webgl.
 */
export function CoreStatic({ className, always = false }: { className?: string; always?: boolean }) {
  return (
    <div className={cn(always ? "" : "core-static", "pointer-events-none", className)} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <radialGradient id="cs-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cs-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9d0ff" />
            <stop offset="0.45" stopColor="#8f78ff" />
            <stop offset="1" stopColor="#2ee6c5" />
          </linearGradient>
          <linearGradient id="cs-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b8f7ea" />
            <stop offset="0.5" stopColor="#7c5cff" />
            <stop offset="1" stopColor="#c9bcff" />
          </linearGradient>
          <linearGradient id="cs-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#cs-glow)" />
        <g transform="translate(200 200) rotate(45)">
          <rect x="-150" y="-22" width="300" height="44" rx="10" fill="url(#cs-a)" opacity="0.95" />
          <rect x="-146" y="-20" width="292" height="12" rx="6" fill="url(#cs-shine)" opacity="0.5" />
        </g>
        <g transform="translate(200 200) rotate(-45)">
          <rect x="22" y="-22" width="128" height="44" rx="10" fill="url(#cs-b)" opacity="0.92" />
          <rect x="-150" y="-22" width="128" height="44" rx="10" fill="url(#cs-b)" opacity="0.92" />
        </g>
        <circle cx="200" cy="200" r="16" fill="#efeaff" opacity="0.9" />
        {Array.from({ length: 28 }).map((_, i) => {
          const a = (i / 28) * Math.PI * 2;
          const r = 150 + ((i * 37) % 40);
          return <circle key={i} cx={200 + Math.cos(a) * r} cy={200 + Math.sin(a) * r * 0.8} r={i % 4 === 0 ? 2.2 : 1.3} fill={i % 3 === 0 ? "#2ee6c5" : "#7c5cff"} opacity="0.7" />;
        })}
      </svg>
    </div>
  );
}
