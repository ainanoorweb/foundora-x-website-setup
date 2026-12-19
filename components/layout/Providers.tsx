"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

type Prefs = {
  reduced: boolean;
  setReduced: (v: boolean) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  lenis: Lenis | null;
};

const PrefsContext = createContext<Prefs>({
  reduced: false,
  setReduced: () => {},
  theme: "dark",
  toggleTheme: () => {},
  lenis: null,
});

export const usePrefs = () => useContext(PrefsContext);

function readInitialReduced() {
  if (typeof window === "undefined") return false;
  const saved = localStorage.getItem("fx-reduce-motion");
  if (saved !== null) return saved === "1";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [reduced, setReducedState] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Initialise from storage / media queries after mount (avoids hydration mismatch).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedState(readInitialReduced());
    setTheme((document.documentElement.dataset.theme as "dark" | "light") || "dark");
    const lowPower =
      window.matchMedia("(max-width: 820px)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4 ||
      // @ts-expect-error deviceMemory is not in all TS DOM libs
      (navigator.deviceMemory ?? 8) <= 4;
    setStore({ lowPower });
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (localStorage.getItem("fx-reduce-motion") === null) setReducedState(mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduce" : "full";
    setStore({ reducedMotion: reduced });
  }, [reduced]);

  // Lenis smooth scroll, synced with GSAP ScrollTrigger. Disabled for reduced motion.
  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    l.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(l);
    return () => {
      gsap.ticker.remove(raf);
      l.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // Pointer position for 3D tilt (normalised -1..1).
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setStore({ pointer: { x: (e.clientX / window.innerWidth) * 2 - 1, y: -((e.clientY / window.innerHeight) * 2 - 1) } });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const setReduced = useCallback((v: boolean) => {
    localStorage.setItem("fx-reduce-motion", v ? "1" : "0");
    setReducedState(v);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("fx-theme", next);
      return next;
    });
  }, []);

  return (
    <PrefsContext.Provider value={{ reduced, setReduced, theme, toggleTheme, lenis }}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"} transition={{ ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </PrefsContext.Provider>
  );
}

/** Inline script that sets theme + motion attributes before paint (no flash). */
export const themeScript = `(function(){try{var t=localStorage.getItem('fx-theme');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.dataset.theme=t;var m=localStorage.getItem('fx-reduce-motion');var r=m!==null?m==='1':window.matchMedia('(prefers-reduced-motion: reduce)').matches;document.documentElement.dataset.motion=r?'reduce':'full';}catch(e){}})();`;
