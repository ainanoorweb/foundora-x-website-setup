import { services, pillars } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { PillarNav } from "@/components/sections/services/PillarNav";
import { IconRing } from "@/components/sections/services/IconRing";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { CoreMode } from "@/components/three/CoreMode";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Services", description: "Niche research, sourcing, manufacturing, packaging, branding, websites, SEO, social media, ads, sales and fulfilment: everything a business needs, one team.", path: "/services" });

const compare = [
  { k: "Time", alone: "Months of searching, calls and false starts.", us: "One plan, one timeline, work running in parallel." },
  { k: "Vendors to manage", alone: "A different supplier, printer, designer, developer and courier, each managed by you.", us: "One coordinator and one team; partners are managed for you." },
  { k: "Risk", alone: "Unvetted suppliers, unclear costs and no one accountable for results.", us: "Vetted partners, actual-cost pricing and monthly reporting." },
  { k: "Your role", alone: "Project manager for everything.", us: "Founder: decisions, product and customers." },
];

export default function ServicesPage() {
  return (
    <>
      <CoreMode mode="page" />
      <PageHero
        eyebrow="Services"
        title="Everything a business needs. One team."
        highlight={[4, 5]}
        body={`${services.length} services, organised into four pillars. Book one service, or let us run the whole journey from idea to doorstep.`}
        crumbs={[{ name: "Services", href: "/services" }]}
        visual={<IconRing />}
      />
      <section className="container-x pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <PillarNav items={pillars.map((p) => ({ id: p.id, title: p.title, count: services.filter((s) => s.pillar === p.id).length }))} />
          </div>
          <div className="space-y-24 lg:col-span-9">
            {pillars.map((p, n) => (
              <div key={p.id} id={`pillar-${p.id}`} className="scroll-mt-32">
                <p className="mono text-[var(--muted)]">{String(n + 1).padStart(2, "0")} / {p.title}</p>
                <h2 className="type-2 mt-3">{p.title}</h2>
                <p className="mt-3 max-w-xl text-[var(--muted)]">{p.blurb}</p>
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {services.filter((s) => s.pillar === p.id).map((s, i) => (
                    <Reveal key={s.slug} delay={(i % 2) * 0.08}><ServiceCard s={s} /></Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHeader eyebrow="Why one team" title="Doing it alone vs. with Foundora X." />
        <div className="mt-14 overflow-hidden rounded-[20px] border border-[var(--line)]">
          <div className="hidden grid-cols-12 border-b border-[var(--line)] bg-[var(--surface)] md:grid">
            <div className="mono col-span-3 p-5 text-[var(--muted)]"> </div>
            <div className="mono col-span-4 p-5 text-[var(--muted)]">Doing it alone</div>
            <div className="mono col-span-5 p-5 text-[var(--accent-2)]">With Foundora X</div>
          </div>
          {compare.map((c) => (
            <Reveal key={c.k} className="grid gap-2 border-b border-[var(--line)] p-5 last:border-0 md:grid-cols-12 md:gap-0 md:p-0">
              <div className="font-display text-[20px] font-semibold md:col-span-3 md:p-5">{c.k}</div>
              <div className="flex gap-3 text-[var(--muted)] md:col-span-4 md:p-5"><Icon name="close" className="mt-1 h-4 w-4 text-[var(--danger)]" />{c.alone}</div>
              <div className="flex gap-3 md:col-span-5 md:p-5"><Icon name="check" className="mt-1 h-4 w-4 text-[var(--accent-2)]" />{c.us}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" body="Start with the questionnaire or a business audit. We'll recommend only what moves the needle." />
    </>
  );
}
