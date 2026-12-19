import Link from "next/link";
import { partners, partnerCategories } from "@/content/partners";
import { brands } from "@/content/brands";
import { site } from "@/content/site";
import { NetworkExplorer } from "@/components/sections/NetworkExplorer";
import { VettingChecklist } from "@/components/sections/network/VettingChecklist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { CoreMode } from "@/components/three/CoreMode";
import { TiltCard } from "@/components/motion/TiltCard";
import { pageMeta } from "@/lib/seo";
import type { PartnerCategory } from "@/lib/schemas";

export const metadata = pageMeta({ title: "The Network", description: "A curated, pre-vetted community of manufacturers, suppliers, packaging vendors and courier companies across Pakistan.", path: "/network" });

const icons: Record<string, string> = { manufacturer: "gear", supplier: "crate", packaging: "box", courier: "truck", brands: "star" };

export default function NetworkPage() {
  const tiles = [
    ...(Object.keys(partnerCategories) as PartnerCategory[]).map((c) => ({
      href: `/network/${partnerCategories[c].slug}`,
      title: partnerCategories[c].plural,
      blurb: partnerCategories[c].blurb,
      color: partnerCategories[c].color,
      icon: icons[c],
      count: partners.filter((p) => p.category === c).length,
    })),
    { href: "/network/brands", title: "Brands", blurb: "Brands built and helped with Foundora X.", color: "var(--accent-text)", icon: icons.brands, count: brands.length },
  ];
  return (
    <>
      <CoreMode mode="hidden" />
      <section className="container-x relative min-h-[100svh] pb-16 pt-36">
        <div className="mb-10"><Breadcrumbs items={[{ name: "The Network", href: "/network" }]} /></div>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono mb-6 flex items-center gap-3 text-[var(--muted)]"><span className="h-px w-8 bg-[var(--accent-2)]" aria-hidden />The Network</p>
            <SplitText as="h1" immediate text="A Network built for founders." className="type-1 text-balance" highlight={[1]} />
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-lg text-[18px] text-[var(--muted)]">Manufacturers, suppliers, packaging vendors and couriers across Pakistan, vetted in person and organised by niche. Hover a node to meet them.</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/network/join">Join the Network</ButtonLink>
                <ButtonLink href="/start" variant="secondary">Start your brand</ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7"><NetworkExplorer className="mx-auto max-w-[720px]" /></div>
        </div>
      </section>

      <section className="container-x section-y">
        <SectionHeader eyebrow="How we vet" title="Five checks before anyone joins." body="Every partner goes through the same process, and keeps being scored on every order." />
        <div className="mt-14"><VettingChecklist /></div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="Communities" title="Explore by community." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tiles.map((t, i) => (
            <Reveal key={t.href} delay={i * 0.06}>
              <TiltCard className="h-full rounded-[20px]">
                <Link href={t.href} data-cursor="Open" className="card group flex h-full min-h-72 flex-col justify-between p-6 transition-colors hover:border-[var(--line-strong)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-700 group-hover:rotate-[360deg]" style={{ borderColor: t.color, color: t.color }}><Icon name={t.icon} /></span>
                  <div>
                    <p className="font-display text-[40px] font-semibold tabular-nums" style={{ color: t.color }}>{t.count}</p>
                    <h3 className="font-display text-[22px] font-semibold">{t.title}</h3>
                    <p className="mt-2 text-[14px] text-[var(--muted)]">{t.blurb}</p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        {partners.some((p) => p.placeholder) && <p className="mono mt-6 text-[10px] text-[var(--gold)]">Counts include placeholder entries until real partners are added in content/partners.ts.</p>}
      </section>

      <section className="container-x section-y pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow="For partners" title="Why partners join." /></div>
          <div className="grid gap-3 lg:col-span-7">
            {site.partnerBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="card flex gap-5 p-6">
                <span className="mono text-[var(--accent-2)]">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="font-display text-[22px] font-semibold">{b.title}</h3><p className="mt-1 text-[var(--muted)]">{b.body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Make, supply, pack or deliver?" body="Join a Network that brings you prepared founders, clear briefs and timely payments." primary={{ label: "Join the Network", href: "/network/join" }} secondary={null} />
    </>
  );
}
