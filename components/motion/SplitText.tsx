"use client";

import { motion, type Variants } from "framer-motion";
import { type ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
  /** Words (0-based) to colour with the accent gradient. */
  highlight?: number[];
};

const word: Variants = {
  hidden: { y: "110%" },
  shown: (i: number) => ({ y: "0%", transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 } }),
};

/**
 * Words slide up from a mask with a 40ms stagger. No paid plugin.
 * The in-view observer sits on the (unclipped) heading, the words follow via variants.
 */
export function SplitText({ text, as = "h2", className, delay = 0, immediate = false, highlight = [] }: Props) {
  const words = text.split(" ");
  const Tag = (motion as unknown as Record<string, ElementType>)[typeof as === "string" ? as : "h2"] ?? motion.h2;
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(immediate ? { animate: "shown" } : { whileInView: "shown", viewport: { once: true, amount: 0.3 } })}
      transition={{ delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
            <motion.span
              custom={i + delay / 0.04}
              variants={word}
              className={cn(
                "split-word",
                highlight.includes(i) && "bg-gradient-to-r from-[var(--accent-text)] to-[var(--accent-2)] bg-clip-text text-transparent",
              )}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
