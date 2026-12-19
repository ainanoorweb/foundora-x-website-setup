"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolio } from "@/content/portfolio";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { usePrefs } from "@/components/layout/Providers";

gsap.registerPlugin(ScrollTrigger);

/** Horizontal pinned scroll of featured work (desktop); native swipe on touch / reduced motion. */
export function FeaturedPortfolio() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { reduced } = usePrefs();
  const items = portfolio.filter((p) => p.featured);

  useGSAP(
    () => {
      if (reduced || !track.current || !section.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth + 80;
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [reduced], revertOnUpdate: true },
  );

  if (!items.length) return null;
  return (
    <section ref={section} className="relative overflow-hidden py-[clamp(80px,10vw,140px)] lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
      <div className="container-x mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader eyebrow="Featured work" title="Proof, not promises." />
        <Link href="/portfolio" className="mono inline-flex min-h-11 items-center gap-2 text-[var(--muted)] hover:text-[var(--text)]">All work <Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
      <div className="overflow-x-auto [scrollbar-width:none] lg:overflow-visible" data-cursor="Drag">
        <div ref={track} className="flex w-max snap-x snap-mandatory gap-4 px-[clamp(20px,5vw,80px)]">
          {items.map((p) => (
            <div key={p.slug} className="w-[82vw] shrink-0 snap-start sm:w-[56vw] lg:w-[38vw]">
              <ProjectCard p={p} />
            </div>
          ))}
          <Link href="/portfolio" data-cursor="Open" className="card flex w-[60vw] shrink-0 snap-start flex-col items-center justify-center gap-4 p-10 text-center sm:w-[36vw] lg:w-[24vw]">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--line-strong)]"><Icon name="arrow-up-right" /></span>
            <span className="type-3">See the full portfolio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
