"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePrefs } from "./Providers";
import { navLinks } from "./nav";
import { site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = usePrefs();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={cn("flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] transition-colors hover:border-[var(--text)]", className)}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} className="h-[18px] w-[18px]" />
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { lenis } = usePrefs();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 80);
      setHidden(y > 240 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent-strong)] focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className={cn("container-x transition-all duration-500", compact ? "pt-3" : "pt-6")}>
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-full transition-all duration-500",
              compact ? "glass border border-[var(--line)] py-2 pl-5 pr-2" : "border border-transparent py-2",
            )}
          >
            <Link href="/" aria-label={`${site.name} home`} className="flex min-h-11 items-center">
              <Logo />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-[14.5px] transition-colors",
                        isActive(l.href) ? "text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]",
                      )}
                    >
                      {l.label}
                      {isActive(l.href) && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent-2)]" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle className="hidden sm:flex" />
              <Magnetic className="hidden sm:inline-block">
                <ButtonLink href="/start" icon={null}>Start your brand</ButtonLink>
              </Magnetic>
              <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)] lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((o) => !o)}
              >
                <Icon name={open ? "close" : "menu"} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-[var(--bg)] px-[clamp(20px,5vw,80px)] pb-8 pt-28"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                    <Link href={l.href} className="flex min-h-14 items-center justify-between border-b border-[var(--line)] font-display text-[clamp(30px,8vw,48px)] font-semibold tracking-[-0.02em]">
                      <span>{l.label}</span>
                      <span className="mono text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/start" size="lg">Start your brand</ButtonLink>
                <ThemeToggle />
              </div>
            </nav>
            <div className="mt-6 grid grid-cols-3 gap-2">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="card flex min-h-14 flex-col items-center justify-center gap-1 text-[13px]">
                <Icon name="whatsapp" /> WhatsApp
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="card flex min-h-14 flex-col items-center justify-center gap-1 text-[13px]">
                <Icon name="phone" /> Call
              </a>
              <a href={`mailto:${site.email}`} className="card flex min-h-14 flex-col items-center justify-center gap-1 text-[13px]">
                <Icon name="mail" /> Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
