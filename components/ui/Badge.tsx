import { cn } from "@/lib/utils";

export function Badge({ children, className, tone = "default" }: { children: React.ReactNode; className?: string; tone?: "default" | "accent" | "teal" | "gold" | "ph" }) {
  const tones = {
    default: "border-[var(--line-strong)] text-[var(--muted)]",
    accent: "border-[color-mix(in_oklab,var(--accent)_45%,transparent)] text-[var(--accent-text)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]",
    teal: "border-[color-mix(in_oklab,var(--accent-2)_45%,transparent)] text-[var(--accent-2)] bg-[color-mix(in_oklab,var(--accent-2)_8%,transparent)]",
    gold: "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] text-[var(--gold)] bg-[color-mix(in_oklab,var(--gold)_8%,transparent)]",
    ph: "border-dashed border-[var(--line-strong)] text-[var(--muted)]",
  };
  return <span className={cn("mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px]", tones[tone], className)}>{children}</span>;
}

export function Chip({ active, children, className, ...rest }: { active?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-colors duration-200",
        active
          ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--text)]"
          : "border-[var(--line-strong)] text-[var(--muted)] hover:border-[var(--text)] hover:text-[var(--text)]",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
