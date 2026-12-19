import { site } from "@/content/site";
import { team } from "@/content/team";
import { PageHero } from "@/components/sections/PageHero";
import { StoryTimeline } from "@/components/sections/about/StoryTimeline";
import { Interlock } from "@/components/sections/about/Interlock";
import { OfficeCarousel } from "@/components/sections/about/OfficeCarousel";
import { ValueIcon } from "@/components/sections/about/ValueIcon";
import { FounderNote } from "@/components/sections/home/FounderNote";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaOr, Placeholder } from "@/components/ui/Placeholder";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { CoreMode } from "@/components/three/CoreMode";
import { CoreStatic } from "@/components/three/CoreStatic";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About", description: "We build the business. You own the brand. The story, mission, values and team behind Foundora X.", path: "/about" });

export default function AboutPage() {
  const addr = site.address;
  const mapsHref = site.mapLink ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${addr.street}, ${addr.city}, ${addr.country}`)}`;
  return (
    <>
      <CoreMode mode="split" />
      <PageHero
        eyebrow="About"
        title="We build the business. You own the brand."
        highlight={[5, 6]}
        body="Two halves of one promise: the idea is yours, the execution is ours. Together they make a real business."
        crumbs={[{ name: "About", href: "/about" }]}
        visual={<div className="aspect-square"><CoreStatic className="h-full w-full" /></div>}
      />

      <section className="container-x section-y pt-12">
        <SectionHeader eyebrow="Our story" title="How we got here." align="center" />
        <div className="mt-16"><StoryTimeline /></div>
      </section>

      <section className="container-x section-y pt-0">
        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="card p-8 lg:p-10">
            <p className="mono text-[var(--muted)]">Mission</p>
            <p className="mt-6 font-display text-[24px] font-medium leading-snug">{site.mission}</p>
          </Reveal>
          <Reveal delay={0.08} className="card p-8 lg:p-10">
            <p className="mono text-[var(--muted)]">Vision</p>
            <p className="mt-6 font-display text-[24px] font-medium leading-snug">{site.vision}</p>
          </Reveal>
          <Reveal delay={0.16} className="card p-8 lg:p-10">
            <p className="mono text-[var(--muted)]">Values</p>
            <ul className="mt-6 space-y-5">
              {site.values.map((v, i) => (
                <li key={v.title} className="flex gap-4">
                  <ValueIcon i={i} />
                  <div><p className="font-display text-[19px] font-semibold">{v.title}</p><p className="text-[14px] text-[var(--muted)]">{v.body}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="What makes us different" title="The Network, plus the team that sells." body="Most agencies stop at the screen; most suppliers stop at the factory gate. We connect a vetted Network of makers and movers with an in-house digital team, so nothing falls between the cracks." />
          </div>
          <div className="lg:col-span-6"><Interlock /></div>
        </div>
      </section>

      <FounderNote eyebrow="Founder's message" />

      <section className="container-x section-y pt-0">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow="Team" title="The people behind the work." />
          <ButtonLink href="/team" variant="secondary">Meet the team</ButtonLink>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {team.slice(0, 4).map((m, i) => (
            <Reveal key={`${m.name}-${i}`} delay={i * 0.05}>
              <div className="aspect-[4/5] overflow-hidden rounded-[20px]"><MediaOr src={m.photo} alt={`${m.name}, ${m.role}`} label="[Team member photo]" /></div>
              <p className="mt-3 font-medium">{m.name}</p>
              <p className="text-[14px] text-[var(--muted)]">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="Our office" title="Come and see us." />
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7"><OfficeCarousel /></div>
          <div className="space-y-4 lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden rounded-[20px] border border-[var(--line)]">
              {site.mapEmbedUrl ? <iframe src={site.mapEmbedUrl} title="Office location map" className="h-full w-full" loading="lazy" /> : <Placeholder label="[Map embed]" />}
            </div>
            <div className="card space-y-3 p-6">
              <p className="flex gap-3"><Icon name="pin" className="mt-0.5 text-[var(--muted)]" />{addr.street}, {addr.city}, {addr.region}, {addr.country}</p>
              {site.officeHours.map((h) => <p key={h.days} className="flex gap-3"><Icon name="clock" className="mt-0.5 text-[var(--muted)]" />{h.days}: {h.hours}</p>)}
              <ButtonLink href={mapsHref} variant="secondary" icon="arrow-up-right" className="mt-2">Visit us</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
