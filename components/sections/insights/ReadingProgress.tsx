"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Article wrapper with a reading-progress bar. */
export function ProgressArticle({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  return (
    <article ref={ref} className={className}>
      <motion.div aria-hidden className="fixed inset-x-0 top-[2px] z-[71] h-[3px] origin-left bg-[var(--accent-2)]" style={{ scaleX }} />
      {children}
    </article>
  );
}

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="mono inline-flex min-h-11 items-center rounded-full border border-[var(--line-strong)] px-4 text-[10.5px] hover:border-[var(--text)]" aria-label={`Share on ${l.label}`}>
          {l.label}
        </a>
      ))}
      <button type="button" onClick={() => navigator.clipboard?.writeText(url)} className="mono inline-flex min-h-11 items-center rounded-full border border-[var(--line-strong)] px-4 text-[10.5px] hover:border-[var(--text)]">Copy link</button>
    </div>
  );
}
