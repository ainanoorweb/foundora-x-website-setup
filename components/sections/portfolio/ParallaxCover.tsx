"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MediaOr } from "@/components/ui/Placeholder";

export function ParallaxCover({ src, alt }: { src: string | null; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <div ref={ref} className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[var(--line)]">
      <motion.div className="absolute inset-[-12%]" style={{ y }}>
        <MediaOr src={src} alt={alt} label="[Project cover image]" />
      </motion.div>
    </div>
  );
}
