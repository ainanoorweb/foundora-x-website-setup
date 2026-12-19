import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost";
type Common = { variant?: Variant; size?: "md" | "lg"; className?: string; children: React.ReactNode; icon?: string | null; cursor?: string };

const styles: Record<Variant, string> = {
  primary: "bg-[var(--accent-strong)] text-white hover:shadow-[0_0_40px_-6px_var(--accent)]",
  secondary: "border border-[var(--line-strong)] text-[var(--text)] hover:border-[var(--text)] hover:bg-[color-mix(in_oklab,var(--text)_6%,transparent)]",
  ghost: "text-[var(--text)] hover:text-[var(--accent-2)]",
};

function classes(variant: Variant, size: "md" | "lg", className?: string) {
  return cn(
    "group/btn relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-50",
    size === "lg" ? "px-7 py-3.5 text-[16px]" : "px-5 py-2.5 text-[15px]",
    variant === "ghost" && "px-0 min-h-10",
    styles[variant],
    className,
  );
}

function Inner({ children, icon }: { children: React.ReactNode; icon?: string | null }) {
  return (
    <>
      <span>{children}</span>
      {icon !== null && (
        <Icon name={icon ?? "arrow"} className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
      )}
    </>
  );
}

export function ButtonLink({ href, variant = "primary", size = "md", className, children, icon, cursor, ...rest }: Common & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const external = /^https?:|^mailto:|^tel:/.test(href);
  if (external)
    return (
      <a href={href} className={classes(variant, size, className)} data-cursor={cursor} {...rest} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  return (
    <Link href={href} className={classes(variant, size, className)} data-cursor={cursor} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

export function Button({ variant = "primary", size = "md", className, children, icon = null, cursor, ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, className)} data-cursor={cursor} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
