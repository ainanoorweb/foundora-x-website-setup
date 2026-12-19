import { useId } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** The X mark: two crossing beams with a small gap, accent gradient. */
export function XMark({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`xg-${id}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
        <linearGradient id={`xg2-${id}`} x1="48" y1="0" x2="0" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent-2)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      {/* Beam 1: continuous */}
      <path d="M6 9.5 9.5 6 42 38.5 38.5 42Z" fill={`url(#xg-${id})`} />
      {/* Beam 2: split around the crossing with a small gap */}
      <path d="M38.5 6 42 9.5 27.6 23.9 24.1 20.4Z" fill={`url(#xg2-${id})`} />
      <path d="M20.4 24.1 23.9 27.6 9.5 42 6 38.5Z" fill={`url(#xg2-${id})`} />
    </svg>
  );
}

type Variant = "mark-only" | "horizontal" | "stacked";

export function Logo({ variant = "horizontal", className, markRef }: { variant?: Variant; className?: string; markRef?: React.Ref<HTMLSpanElement> }) {
  if (site.logo.svg) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={site.logo.svg} alt={site.name} className={cn("h-8 w-auto", className)} />;
  }
  const mark = (
    <span ref={markRef} data-logo-mark className="inline-flex">
      <XMark className={variant === "stacked" ? "h-12 w-12" : "h-[1.15em] w-[1.15em]"} />
    </span>
  );
  if (variant === "mark-only") return <span className={cn("inline-flex", className)} aria-label={site.name} role="img">{mark}</span>;
  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-bold tracking-[0.18em] text-[var(--text)]",
        variant === "stacked" ? "flex-col gap-3 text-2xl" : "gap-2 text-[17px]",
        className,
      )}
      aria-label={site.name}
      role="img"
    >
      <span aria-hidden="true">FOUNDORA</span>
      {mark}
    </span>
  );
}
