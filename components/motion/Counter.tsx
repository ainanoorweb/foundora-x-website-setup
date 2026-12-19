"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { formatNumber } from "@/lib/utils";

/** Counts up to a real value when visible. Null shows a placeholder. */
export function Counter({ value, suffix = "", prefix = "", decimals = 0 }: { value: number | null; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView || value === null) return;
    const controls = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setDisplay(v) });
    return () => controls.stop();
  }, [inView, value]);
  if (value === null) return <span ref={ref}>[__]</span>;
  return (
    <span ref={ref}>
      {prefix}
      {decimals ? display.toFixed(decimals) : formatNumber(Math.round(display))}
      {suffix}
    </span>
  );
}
