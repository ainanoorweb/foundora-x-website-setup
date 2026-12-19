"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { setStore, store, subscribe } from "@/lib/store";
import { usePrefs } from "@/components/layout/Providers";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { CoreStatic } from "@/components/three/CoreStatic";
import { PakistanMap } from "@/components/sections/PakistanMap";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Hero } from "./Hero";
import {
  BoxStatic,
  BrandGrid,
  ConstellationStatic,
  Devices,
  DragPad,
  NicheTeaser,
  ProductToggle,
  SalesChat,
  SupplierNode,
  ThoughtChips,
} from "./ChapterVisuals";

gsap.registerPlugin(ScrollTrigger);

export const CHAPTERS = ["Spark", "Niche", "Product", "Packaging", "Brand", "Launch", "Sales", "Doorstep", "Growth"];

function Chapter({
  index,
  title,
  body,
  aside,
  visual,
  highlight,
  center = false,
}: {
  index: number;
  title: string;
  body: string;
  aside?: React.ReactNode;
  visual?: React.ReactNode;
  highlight?: number[];
  center?: boolean;
}) {
  const label = `${String(index).padStart(2, "0")} / ${CHAPTERS[index - 1]}`;
  return (
    <section data-chapter={index} id={`chapter-${index}`} aria-label={`Chapter ${label}`} className="relative h-[130vh] md:h-[180vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {center ? (
          <div className="container-x relative text-center">
            <p className="mono mb-6 text-[var(--muted)]">{label}</p>
            <SplitText text={title} className="type-hero mx-auto max-w-5xl text-balance" highlight={highlight} />
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-[18px] text-[var(--muted)]">{body}</p>
            </Reveal>
            {aside}
          </div>
        ) : (
          <div className="container-x grid h-full w-full grid-rows-[minmax(0,1fr)_auto] items-center gap-4 md:grid-cols-12 md:grid-rows-1 md:gap-8">
            <div className="relative order-2 pb-10 md:order-1 md:col-span-5 md:pb-0">
              <p className="mono mb-5 flex items-center gap-3 text-[var(--muted)]">
                <span className="h-px w-8 bg-[var(--accent-2)]" aria-hidden />
                {label}
              </p>
              <SplitText text={title} className="type-2 text-balance" highlight={highlight} />
              <Reveal delay={0.15}>
                <p className="mt-5 max-w-md text-[17px] text-[var(--muted)]">{body}</p>
              </Reveal>
              {aside}
            </div>
            <div data-visual className="relative order-1 flex h-full min-h-0 items-center justify-center pt-24 md:order-2 md:col-span-7 md:pt-0">
              {visual}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ChapterIndicator() {
  const [c, setC] = useState(0);
  const { lenis } = usePrefs();
  useEffect(() => subscribe(() => setC((prev) => (Math.round(store.chapter * 4) / 4 !== prev ? Math.round(store.chapter * 4) / 4 : prev))), []);
  const active = Math.floor(c + 0.25);
  const visible = c > 0.6 && c < 9.7;
  const go = (i: number) => {
    const el = document.getElementById(`chapter-${i}`);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 0.3;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y });
  };
  return (
    <nav
      aria-label="Journey chapters"
      className={cn("fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-500 xl:block", visible ? "opacity-100" : "pointer-events-none opacity-0")}
    >
      <ol className="space-y-1">
        {CHAPTERS.map((name, i) => {
          const idx = i + 1;
          const on = active === idx;
          return (
            <li key={name}>
              <button type="button" onClick={() => go(idx)} tabIndex={visible ? 0 : -1} aria-current={on ? "step" : undefined} className="group flex min-h-7 items-center justify-end gap-3">
                <span className={cn("mono text-[10px] transition-all duration-300", on ? "text-[var(--text)] opacity-100" : "text-[var(--muted)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100")}>
                  {String(idx).padStart(2, "0")} {name}
                </span>
                <span className={cn("block h-px transition-all duration-300", on ? "w-8 bg-[var(--accent-2)]" : "w-4 bg-[var(--line-strong)]")} />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const { reduced } = usePrefs();

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-chapter]", root.current);
      // Drive the Core: chapter value = index + progress through the section.
      sections.forEach((sec) => {
        const i = Number(sec.dataset.chapter);
        ScrollTrigger.create({
          trigger: sec,
          start: i === 0 ? "top top" : "top center",
          end: "bottom center",
          onUpdate: (self) => setStore({ chapter: i + self.progress }),
          onLeaveBack: () => i === 0 && setStore({ chapter: 0 }),
          onLeave: () => i === 9 && setStore({ chapter: 10 }),
        });
      });
      if (reduced) return;

      const pinned = (sel: string) => ({ trigger: root.current!.querySelector(sel), start: "top 70%", end: "bottom bottom", scrub: 0.6 });

      // 01 Spark: chips drift in and gather toward the spark.
      const chips = gsap.utils.toArray<HTMLElement>("[data-chip]", root.current);
      chips.forEach((chip) => {
        const vmin = Math.min(window.innerWidth, window.innerHeight) / 100;
        gsap.set(chip, { clearProps: "transform" });
        const dx = Number(chip.dataset.x) * vmin;
        const dy = Number(chip.dataset.y) * vmin;
        gsap
          .timeline({ scrollTrigger: pinned('[data-chapter="1"]') })
          .fromTo(chip, { xPercent: -50, yPercent: -50, x: dx * 1.6, y: dy * 1.6, opacity: 0 }, { x: dx, y: dy, opacity: 1, duration: 1, ease: "power3.out" })
          .to(chip, { x: dx * 0.12, y: dy * 0.12, opacity: 0, scale: 0.5, duration: 1, ease: "power3.in" }, "+=0.4");
      });

      // 05 Brand: identity elements fly in and lock into a grid.
      gsap.utils.toArray<HTMLElement>("[data-brand-el]", root.current).forEach((el, i) => {
        gsap.from(el, { x: (i % 2 ? 1 : -1) * 260, y: (i < 2 ? -1 : 1) * 180, rotate: (i % 2 ? 1 : -1) * 25, opacity: 0, ease: "power3.inOut", scrollTrigger: { ...pinned('[data-chapter="5"]'), end: "center center" } });
      });

      // 06 Launch: devices float in.
      gsap.utils.toArray<HTMLElement>("[data-device]", root.current).forEach((el, i) => {
        gsap.from(el, { y: 120 + i * 60, opacity: 0, ease: "power3.inOut", scrollTrigger: { ...pinned('[data-chapter="6"]'), end: "center center" } });
      });

      // 07 Sales: chat messages appear one by one; funnel bars grow.
      const tl7 = gsap.timeline({ scrollTrigger: pinned('[data-chapter="7"]') });
      gsap.utils.toArray<HTMLElement>("[data-msg]", root.current).forEach((m) => tl7.from(m, { y: 24, opacity: 0, duration: 1, ease: "power3.out" }));
      tl7.from(gsap.utils.toArray<HTMLElement>("[data-funnel]", root.current), { scaleX: 0, transformOrigin: "50% 50%", opacity: 0, stagger: 0.4, duration: 1 }, 0.5);

      // 08 Doorstep: routes draw from the fulfilment hub; a parcel travels one route.
      const routes = gsap.utils.toArray<SVGPathElement>("[data-chapter='8'] [data-route]", root.current);
      const tl8 = gsap.timeline({ scrollTrigger: pinned('[data-chapter="8"]') });
      tl8.fromTo(routes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 1, ease: "power3.inOut" });
      const parcel = root.current!.querySelector<SVGGElement>("[data-parcel]");
      const longest = routes.find((r) => r.dataset.route === "Karachi") ?? routes[0];
      if (parcel && longest) {
        const len = longest.getTotalLength();
        const o = { t: 0 };
        tl8.to(o, {
          t: 1,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            const p = longest.getPointAtLength(o.t * len);
            parcel.setAttribute("transform", `translate(${p.x} ${p.y})`);
            parcel.style.opacity = o.t > 0.01 ? "1" : "0";
          },
        }, 0.4);
      }
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const cities = site.deliveryCities.filter((c) => !c.hub).map((c) => c.name);

  return (
    <div ref={root}>
      <ChapterIndicator />
      <Hero />

      <Chapter
        index={1}
        title="It begins with a spark."
        body="A founder arrives with an idea, a budget, or just ambition. That is enough to start."
        highlight={[4]}
        visual={<ThoughtChips />}
      />

      <Chapter
        index={2}
        title="We find the niche worth chasing."
        body="A short questionnaire and real market research narrow hundreds of possibilities down to the niche that fits you."
        highlight={[3]}
        aside={<div className="mt-6 md:hidden"><NicheTeaser /></div>}
        visual={
          <>
            <ConstellationStatic />
            <div className="absolute right-0 top-1/2 hidden w-full max-w-md -translate-y-1/2 md:block">
              <NicheTeaser />
            </div>
          </>
        }
      />

      <Chapter
        index={3}
        title="Source it, or make it yours."
        body="Ready-made from vetted suppliers, or manufactured from your own design. Either way, the manufacturers and suppliers of the Network do the heavy lifting."
        highlight={[4]}
        aside={<ProductToggle />}
        visual={<><SupplierNode /><BoxStatic /></>}
      />

      <Chapter
        index={4}
        title="Packaging that protects and sells."
        body="Structure, print and unboxing designed together, then produced by packaging partners. Drag the box to inspect it."
        highlight={[4]}
        visual={<><BoxStatic wrapped /><DragPad /></>}
      />

      <Chapter
        index={5}
        title="A brand people remember."
        body="Logo, colours, typography and stationery, built around your customer and locked into one system."
        highlight={[3]}
        visual={<BrandGrid />}
      />

      <Chapter
        index={6}
        title="Launched everywhere they look."
        body="A fast website, a feed that builds trust, and search results that put you first. Website, social media, SEO and content."
        highlight={[1]}
        visual={<Devices />}
      />

      <Chapter
        index={7}
        title="Leads in. Orders out."
        body="Weekly content plans, campaigns and a sales team that answers every DM, with a clear monthly report."
        highlight={[3]}
        visual={<SalesChat />}
      />

      <Chapter
        index={8}
        title="Delivered to the doorstep."
        body="Packing, courier partners, tracking, cash-on-delivery and returns, handled across Pakistan."
        highlight={[3]}
        visual={
          <div className="relative w-full max-w-[560px]">
            <PakistanMap routes={cities}>
              <g data-parcel style={{ opacity: 0 }} aria-hidden>
                <rect x="-8" y="-8" width="16" height="16" rx="3" fill="var(--gold)" />
                <path d="M-8 -2h16M0 -8v16" stroke="#07090f" strokeWidth="1.2" />
              </g>
            </PakistanMap>
          </div>
        }
      />

      <Chapter
        index={9}
        center
        title="From scratch to scale."
        body="Once the engine runs, we keep tuning it: new products, new channels, new cities."
        highlight={[2]}
        aside={
          <div className="mt-10 flex justify-center">
            <CoreStatic className="absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 opacity-60" />
            <Magnetic>
              <ButtonLink href="/start" size="lg">Start your brand</ButtonLink>
            </Magnetic>
          </div>
        }
      />
    </div>
  );
}
