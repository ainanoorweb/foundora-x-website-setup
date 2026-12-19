import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolio, getProject, categoryLabel } from "@/content/portfolio";
import { getMdx } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { ParallaxCover } from "@/components/sections/portfolio/ParallaxCover";
import { Results } from "@/components/sections/portfolio/Results";
import { BeforeAfter } from "@/components/sections/portfolio/BeforeAfter";
import { Gallery } from "@/components/sections/portfolio/Gallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Mdx } from "@/components/ui/Mdx";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";

const STAGE_ICONS: Record<string, string> = { Spark: "spark", Niche: "compass", Product: "crate", Packaging: "box", Brand: "pen", Launch: "browser", Sales: "chat", Doorstep: "truck", Growth: "chart" };

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title} · Portfolio`, description: `${categoryLabel(p.category)} project for ${p.client}.`, path: `/portfolio/${p.slug}` });
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const mdx = p.caseStudy ? getMdx("case-studies", p.caseStudy) : null;
  const fm = (mdx?.data ?? {}) as { challenge?: string | null; stages?: { stage: string; text: string }[]; quote?: string | null; quoteBy?: string | null };
  const idx = portfolio.findIndex((x) => x.slug === p.slug);
  const next = portfolio[(idx + 1) % portfolio.length];
  const showSlider = ["branding", "websites", "graphic-design", "packaging", "stationery"].includes(p.category);

  return (
    <>
      <PageHero eyebrow={`${categoryLabel(p.category)} · ${p.year}`} title={p.title} crumbs={[{ name: "Portfolio", href: "/portfolio" }, { name: p.title, href: `/portfolio/${p.slug}` }]}>
        <dl className="grid max-w-3xl grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 md:grid-cols-4">
          <div><dt className="mono text-[10.5px] text-[var(--muted)]">Client</dt><dd className="mt-1">{p.client}</dd></div>
          <div><dt className="mono text-[10.5px] text-[var(--muted)]">Category</dt><dd className="mt-1">{categoryLabel(p.category)}</dd></div>
          <div><dt className="mono text-[10.5px] text-[var(--muted)]">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div><dt className="mono text-[10.5px] text-[var(--muted)]">Services</dt><dd className="mt-1">{p.services.join(", ")}</dd></div>
        </dl>
      </PageHero>

      <section className="container-x pb-24"><ParallaxCover src={p.cover} alt={p.title} /></section>

      <section className="container-x section-y pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeader eyebrow="01" title="The challenge" /></div>
          <Reveal className="lg:col-span-8"><p className="text-[clamp(20px,2vw,28px)] leading-snug">{fm.challenge ?? "[Challenge: add a case study MDX file for this project.]"}</p></Reveal>
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeader eyebrow="02" title="What we did" /></div>
          <div className="space-y-3 lg:col-span-8">
            {(fm.stages?.length ? fm.stages : p.services.map((s) => ({ stage: "Launch", text: s }))).map((s, i) => (
              <Reveal key={i} delay={i * 0.05} className="card flex items-start gap-5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent-2)]"><Icon name={STAGE_ICONS[s.stage] ?? "spark"} /></span>
                <div><p className="mono text-[var(--muted)]">{s.stage}</p><p className="mt-1 text-[17px]">{s.text}</p></div>
              </Reveal>
            ))}
            {mdx?.content.trim() && <div className="pt-6"><Mdx source={mdx.content} /></div>}
          </div>
        </div>
      </section>

      {(p.metrics.length > 0 || showSlider) && (
        <section className="container-x section-y pt-0">
          <SectionHeader eyebrow="03" title="Results" body={p.placeholder ? "Placeholder values: real results will be added from content." : undefined} />
          <div className="mt-12 space-y-6">
            <Results metrics={p.metrics} />
            {showSlider && <BeforeAfter before={p.gallery[0] ?? null} after={p.gallery[1] ?? null} label={p.title} />}
          </div>
        </section>
      )}

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="04" title="Gallery" />
        <div className="mt-12"><Gallery images={p.gallery} title={p.title} /></div>
      </section>

      {p.videoUrl && (
        <section className="container-x section-y pt-0">
          <SectionHeader eyebrow="05" title="Video" />
          <div className="mt-12 aspect-video overflow-hidden rounded-[20px] border border-[var(--line)]">
            <video src={p.videoUrl} controls preload="none" poster={p.cover ?? undefined} className="h-full w-full" aria-label={`${p.title} video`} />
          </div>
        </section>
      )}

      {fm.quote && (
        <section className="container-x section-y pt-0">
          <figure className="mx-auto max-w-4xl text-center">
            <blockquote className="font-display text-[clamp(26px,3vw,44px)] font-medium leading-tight">“{fm.quote}”</blockquote>
            {fm.quoteBy && <figcaption className="mono mt-6 text-[var(--muted)]">{fm.quoteBy}</figcaption>}
          </figure>
        </section>
      )}

      {next && next.slug !== p.slug && (
        <Link href={`/portfolio/${next.slug}`} data-cursor="Next" className="group relative block overflow-hidden border-y border-[var(--line)]">
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--accent-strong)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" aria-hidden />
          <div className="container-x relative flex items-center justify-between gap-6 py-16 md:py-24">
            <div>
              <p className="mono text-[var(--muted)] transition-colors group-hover:text-white/80">Next project</p>
              <p className="type-1 mt-3 transition-colors group-hover:text-white">{next.title}</p>
            </div>
            <Badge className="hidden md:inline-flex">{categoryLabel(next.category)}</Badge>
          </div>
        </Link>
      )}
      <CtaBand />
    </>
  );
}
