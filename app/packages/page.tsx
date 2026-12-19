import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { PackageBuilder } from "@/components/sections/PackageBuilder";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({ title: "Packages & pricing", description: "Brand Discovery, Launch Kit, Growth Retainer, Fulfilment, Business Audit or à la carte. Transparent scopes, actual-cost pass-through.", path: "/packages" });

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Packages" title="Pick a path. Or build your own." highlight={[4, 5]} body={site.costNote} crumbs={[{ name: "Packages", href: "/packages" }]} />
      <section className="container-x pb-24">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06}>
              <TiltCard className="h-full rounded-[20px]">
                <article className={cn("card relative flex h-full flex-col p-8", p.featured && "border-[var(--accent)]")}>
                  {p.featured && <span className="mono absolute right-6 top-6 rounded-full bg-[var(--accent-strong)] px-3 py-1 text-[10px] text-white">Most complete</span>}
                  <p className="mono text-[var(--muted)]">{p.pricingModel}</p>
                  <h2 className="type-3 mt-3">{p.name}</h2>
                  <p className="mt-2 text-[var(--muted)]">{p.forWho}</p>
                  <p className="mt-6 font-display text-[28px] font-semibold text-[var(--gold)]">{p.startingPrice ? `From ${p.startingPrice}` : "Custom quote"}</p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--line)] pt-6">
                    {p.includes.map((x) => <li key={x} className="flex gap-3 text-[15px]"><Icon name="check" className="mt-0.5 h-4 w-4 text-[var(--accent-2)]" />{x}</li>)}
                  </ul>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={`/contact?packages=${p.id}`} variant={p.featured ? "primary" : "secondary"}>Request quote</ButtonLink>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="Build your package" title="Tick what you need." body="Your selection is sent with your quote request. We reply with a scope, timeline and price." />
        <div className="mt-14"><PackageBuilder /></div>
      </section>
      <CtaBand />
    </>
  );
}
