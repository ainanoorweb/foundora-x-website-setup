"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { usePrefs } from "@/components/layout/Providers";

/** Accessible side drawer / modal with focus trap and Escape to close. */
export function Drawer({ open, onClose, title, children, side = "right" }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; side?: "right" | "center" }) {
  const panel = useRef<HTMLDivElement>(null);
  const { lenis } = usePrefs();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("button, a, input, [tabindex]")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a, button, input, select, textarea, iframe, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      prev?.focus();
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-lenis-prevent
            className={
              side === "right"
                ? "absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10"
                : "absolute left-1/2 top-1/2 max-h-[90vh] w-[min(1100px,94vw)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6"
            }
            initial={side === "right" ? { x: "100%" } : { scale: 0.96, opacity: 0 }}
            animate={side === "right" ? { x: 0 } : { scale: 1, opacity: 1 }}
            exit={side === "right" ? { x: "100%" } : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="type-3">{title}</h2>
              <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] hover:border-[var(--text)]" aria-label="Close">
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
