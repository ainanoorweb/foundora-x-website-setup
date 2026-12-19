import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mono flex items-center gap-3 text-[var(--muted)]", className)}>
      <span className="h-px w-8 bg-[var(--accent-2)]" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeader({ eyebrow, title, body, className, align = "left", as = "h2" }: { eyebrow?: string; title: string; body?: string; className?: string; align?: "left" | "center"; as?: "h1" | "h2" }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&_p.mono]:justify-center", className)}>
      {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
      <SplitText as={as} text={title} className={cn(as === "h1" ? "type-1" : "type-2", "text-balance")} />
      {body && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-[18px] text-[var(--muted)]" style={align === "center" ? { marginInline: "auto" } : undefined}>
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
