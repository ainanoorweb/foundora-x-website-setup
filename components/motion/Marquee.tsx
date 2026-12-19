"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Infinite marquee. Pauses on hover; reverses direction when the scroll direction changes. */
export function Marquee({ children, speed = 40, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const [reverse, setReverse] = useState(false);
  const last = useRef(0);
  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last.current) > 4) setReverse(y < last.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={cn("group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}>
      <div
        className="flex w-max shrink-0 gap-6 pr-6 group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${speed}s linear infinite`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {children}
        <div aria-hidden="true" className="flex gap-6">
          {children}
        </div>
      </div>
    </div>
  );
}
