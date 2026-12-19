import Link from "next/link";
import { services } from "@/content/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "", "", "", "md:col-span-2", "", "", "md:col-span-2", "", "", "", ""];

export function ServicesBento() {
  return (
    <section className="container-x section-y">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeader eyebrow="Services" title="One team for every stage." />
        <Link href="/services" className="mono inline-flex min-h-11 items-center gap-2 text-[var(--muted)] hover:text-[var(--text)]">All services <Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
      <div className="mt-14 grid auto-rows-[minmax(200px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 4) * 0.05} className={cn(spans[i] ?? "")}>
            <TiltCard className="h-full rounded-[20px]">
              <Link href={`/services/${s.slug}`} data-cursor="Open" className="card group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:border-[var(--line-strong)]">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent-2)]"><Icon name={s.icon} /></span>
                  <span className="mono text-[10px] text-[var(--muted)]">{s.pillar}</span>
                </div>
                <div>
                  {s.headlineResult && <p className="mb-2 font-display text-[22px] font-semibold text-[var(--gold)]">{s.headlineResult}</p>}
                  <h3 className={cn("font-display font-semibold tracking-[-0.01em]", i === 0 ? "text-[clamp(26px,2.4vw,36px)]" : "text-[20px]")}>{s.title}</h3>
                  <p className="mt-2 text-[15px] text-[var(--muted)]">{s.oneLiner}</p>
                  <span className="mono mt-4 inline-flex items-center gap-2 text-[10.5px] text-[var(--accent-2)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">Learn more <Icon name="arrow" className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
