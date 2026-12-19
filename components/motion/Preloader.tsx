"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "framer-motion";
import { XMark } from "@/components/ui/Logo";
import { store, subscribe } from "@/lib/store";

const MAX_MS = 2500;

/** Sample points on the two beams of the X (48×48 mark space). */
function xPoints(n: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = Math.random();
    const w = (Math.random() - 0.5) * 4.2;
    if (i % 2 === 0) pts.push([7.75 + t * 32.5 + w * 0.7, 7.75 + t * 32.5 - w * 0.7]);
    else pts.push([40.25 - t * 32.5 + w * 0.7, 7.75 + t * 32.5 + w * 0.7]);
  }
  return pts;
}

/**
 * First visit per session: the X assembles from particles while a counter tracks real asset loading
 * (fonts, window load, 3D scene). Then the X flies into the navbar logo. Max 2.5s; click to skip.
 */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);
  const [assembled, setAssembled] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scope, animate] = useAnimate();
  const done = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem("fx-preloaded")) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
  }, []);

  // Real progress: fonts, window load, 3D ready (or reduced motion / no WebGL).
  useEffect(() => {
    if (!show) return;
    let loaded = 0;
    const total = 3;
    const flags = { fonts: false, load: false, three: false };
    const bump = (k: keyof typeof flags) => {
      if (flags[k]) return;
      flags[k] = true;
      loaded++;
    };
    document.fonts?.ready.then(() => bump("fonts"));
    if (document.readyState === "complete") bump("load");
    else window.addEventListener("load", () => bump("load"), { once: true });
    const unsub = subscribe(() => store.ready && bump("three"));
    if (store.ready) bump("three");
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    const tick = () => {
      const elapsed = performance.now() - start;
      const real = loaded / total;
      const timeCap = Math.min(1, elapsed / MAX_MS);
      const targetPct = Math.max(real, timeCap) * 100;
      shown += (targetPct - shown) * 0.12;
      setPct(Math.min(100, Math.round(shown)));
      if (shown > 99.4 || elapsed > MAX_MS) {
        setPct(100);
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  // Particle assembly on canvas.
  useEffect(() => {
    if (!show || !canvas.current) return;
    const c = canvas.current;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const S = 160;
    c.width = S * dpr;
    c.height = S * dpr;
    ctx.scale(dpr, dpr);
    const targets = xPoints(320).map(([x, y]) => [(x / 48) * S, (y / 48) * S]);
    const parts = targets.map(() => ({ x: Math.random() * S * 3 - S, y: Math.random() * S * 3 - S }));
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#7c5cff";
    const teal = getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim() || "#2ee6c5";
    let raf = 0;
    const start = performance.now();
    const loop = () => {
      const t = Math.min(1, (performance.now() - start) / 1300);
      const e = 1 - Math.pow(1 - t, 4);
      ctx.clearRect(0, 0, S, S);
      parts.forEach((p, i) => {
        const [tx, ty] = targets[i];
        const x = p.x + (tx - p.x) * e;
        const y = p.y + (ty - p.y) * e;
        ctx.fillStyle = i % 3 === 0 ? teal : accent;
        ctx.globalAlpha = 0.35 + 0.65 * e;
        ctx.fillRect(x, y, 1.6, 1.6);
      });
      if (t < 1) raf = requestAnimationFrame(loop);
      else setAssembled(true);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [show]);

  async function finish() {
    if (done.current) return;
    done.current = true;
    sessionStorage.setItem("fx-preloaded", "1");
    setAssembled(true);
    const mark = document.querySelector<HTMLElement>("header [data-logo-mark]");
    const fly = scope.current?.querySelector("[data-fly]") as HTMLElement | null;
    if (mark && fly) {
      const a = fly.getBoundingClientRect();
      const b = mark.getBoundingClientRect();
      await animate(
        fly,
        { x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2), scale: b.width / a.width },
        { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
      );
    }
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={scope}
          className="fixed inset-0 z-[95] flex cursor-pointer flex-col items-center justify-center bg-[var(--bg)]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={finish}
          role="status"
          aria-label="Loading Foundora X"
        >
          <div className="relative h-40 w-40">
            <canvas ref={canvas} className="absolute inset-0 h-full w-full" style={{ opacity: assembled ? 0 : 1, transition: "opacity .3s" }} />
            <div data-fly className="absolute inset-0" style={{ opacity: assembled ? 1 : 0, transition: "opacity .3s" }}>
              <XMark className="h-full w-full" />
            </div>
          </div>
          <div className="mono mt-10 tabular-nums text-[var(--muted)]">{String(pct).padStart(3, "0")}%</div>
          <div className="mono mt-3 text-[10px] text-[var(--muted)] opacity-60">Click to skip</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
