"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { XMark } from "@/components/ui/Logo";
import { usePrefs } from "@/components/layout/Providers";

/**
 * Route-change transition: a full-screen panel in --bg sweeps across with the X mark (≈500ms),
 * then the new page renders and its heading reveals.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const { reduced, lenis } = usePrefs();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const target = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (hash / query): let Next handle it
      if (reduced) return;
      e.preventDefault();
      const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
      const path = base && url.pathname.startsWith(base) ? url.pathname.slice(base.length) || "/" : url.pathname;
      target.current = path + url.search + url.hash; // router.push adds basePath itself
      setPhase("in");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduced]);

  // New route rendered: sweep out.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase((p) => (p === "in" ? "out" : p));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          key="pt"
          aria-hidden="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[var(--bg)]"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={phase === "in" ? { clipPath: "inset(0% 0 0 0)" } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => {
            if (phase === "in" && target.current) {
              router.push(target.current);
              target.current = null;
            } else if (phase === "out") setPhase("idle");
          }}
        >
          <motion.div initial={{ scale: 0.6, rotate: -45, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <XMark className="h-16 w-16" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
