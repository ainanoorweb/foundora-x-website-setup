import { cn } from "@/lib/utils";
import { XMark } from "./Logo";

/** Tasteful placeholder block for images / logos that are not provided yet. */
export function Placeholder({ label, className, mark = true }: { label: string; className?: string; mark?: boolean }) {
  return (
    <div className={cn("ph relative flex items-center justify-center overflow-hidden rounded-[inherit]", className)} role="img" aria-label={label}>
      {mark && <XMark className="absolute h-1/3 max-h-24 w-1/3 max-w-24 opacity-[0.07]" />}
      <span className="mono relative px-3 text-center text-[10.5px]">{label}</span>
    </div>
  );
}

/** Image from content, or a placeholder when missing. */
export function MediaOr({ src, alt, label, className }: { src: string | null | undefined; alt: string; label: string; className?: string }) {
  if (!src) return <Placeholder label={label} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={cn("h-full w-full object-cover", className)} />;
}
