import { notFound } from "next/navigation";
import Link from "next/link";
import { services, pillars, getService } from "@/content/services";
import { portfolio } from "@/content/portfolio";
import { PageHero } from "@/components/sections/PageHero";
import { PillarArt } from "@/components/sections/services/PillarArt";
import { Steps } from "@/components/sections/services/Steps";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: `${s.oneLiner} ${s.description}`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const pillar = pillars.find((p) => p.id === s.pillar)!;
  const related = services.filter((x) => x.pillar === s.pillar && x.slug !== s.slug).slice(0, 3);
  const work = portfolio.filter((p) => s.portfolioCategories.includes(p.category)).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${pillar.title} · Service`}
        title={s.title}
        body={s.oneLiner}
        crumbs={[{ name: "Services", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }]}
        visual={<PillarArt pillar={s.pillar} />}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="#quote">Get a quote</ButtonLink>
          <Badge><Icon name="clock" className="h-3.5 w-3.5" /> {s.timeline}</Badge>
        </div>
      </PageHero>

      <section className="container-x pb-24">
        <Reveal><p className="max-w-3xl text-[clamp(20px,2vw,28px)] leading-snug">{s.description}</p></Reveal>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="What you get" title="Deliverables" />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d, i) => (
            <Reveal key={d} delay={(i % 3) * 0.06} className="card flex items-start gap-4 p-6">
              <span className="mono text-[var(--accent-2)]">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[17px]">{d}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="How it works" title="Four clear steps." />
        <div className="mt-14"><Steps steps={s.process} /></div>
      </section>

      <section className="container-x pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="card p-8">
            <p className="mono text-[var(--muted)]">Timeline</p>
            <p className="type-3 mt-4">{s.timeline}</p>
            <p className="mt-3 text-[15px] text-[var(--muted)]">Confirmed in writing after the discovery call. {site.costNote}</p>
          </Reveal>
          <Reveal delay={0.08} className="card p-8">
            <p className="mono text-[var(--muted)]">Best for</p>
            <div className="mt-5 flex flex-wrap gap-2">{s.bestFor.map((b) => <Badge key={b} tone="teal">{b}</Badge>)}</div>
          </Reveal>
        </div>
      </section>

      {work.length > 0 && (
        <section className="container-x section-y pt-0">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader eyebrow="Related work" title="See it in practice." />
            <Link href={`/portfolio?category=${s.portfolioCategories[0]}`} className="mono hidden min-h-11 items-center gap-2 text-[var(--muted)] hover:text-[var(--text)] md:inline-flex">More <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">{work.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        </section>
      )}

      <FaqSection items={s.faq} title={`${s.title}: questions`} />

      {related.length > 0 && (
        <section className="container-x section-y pt-0">
          <SectionHeader eyebrow={`More in ${pillar.title}`} title="Related services" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
        </section>
      )}

      <section id="quote" className="container-x section-y scroll-mt-24 pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeader eyebrow="Get a quote" title={`Let's scope your ${s.title.toLowerCase()}.`} body={site.replyPromise} /></div>
          <div className="card p-6 md:p-10 lg:col-span-8"><ContactForm type="quote" defaultServices={[s.slug]} /></div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.description,
          serviceType: s.title,
          provider: { "@type": "Organization", name: site.name, url: siteUrl },
          areaServed: { "@type": "Country", name: "Pakistan" },
          url: `${siteUrl}/services/${s.slug}`,
        }}
      />
    </>
  );
}
