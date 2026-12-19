import Link from "next/link";
import { team } from "@/content/team";
import { PageHero } from "@/components/sections/PageHero";
import { TeamBadge } from "@/components/sections/TeamBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaOr } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Team", description: "Founders, leadership and the team behind Foundora X.", path: "/team" });

export default function TeamPage() {
  const founders = team.filter((t) => t.group === "founders");
  const leaders = team.filter((t) => t.group === "leadership");
  const crew = team.filter((t) => t.group === "team");
  return (
    <>
      <PageHero eyebrow="Team" title="Builders, makers, sellers." body="A small team with a big Network. Hover or tap a pass to meet the person behind it." crumbs={[{ name: "About", href: "/about" }, { name: "Team", href: "/team" }]} />

      <section className="container-x pb-24">
        <SectionHeader eyebrow="01" title="Founder & Co-founders" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {founders.map((f, i) => (
            <Reveal key={`${f.name}-${i}`} delay={i * 0.08} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                <MediaOr src={f.photo} alt={`${f.name}, ${f.role}`} label="[Founder portrait]" className="grayscale transition duration-700 group-hover:grayscale-0" />
                <div className="pointer-events-none absolute inset-0 bg-[var(--accent)] opacity-0 mix-blend-color transition-opacity duration-700 group-hover:opacity-40" aria-hidden />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="type-3">{f.name}</h3>
                  <p className="mono mt-1 text-[var(--muted)]">{f.role}</p>
                </div>
                {f.socials.map((s) => (
                  <Link key={s.label} href={s.href} aria-label={`${f.name} on ${s.label}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] hover:border-[var(--text)]"><Icon name="link" className="h-4 w-4" /></Link>
                ))}
              </div>
              <p className="mt-3 max-w-lg text-[var(--muted)]">{f.bio}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="02" title="Leadership" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {leaders.map((m, i) => <TeamBadge key={`${m.name}-${i}`} m={m} code={`XF-${String(m.order).padStart(3, "0")}`} />)}
        </div>
      </section>

      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="03" title="Team" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {crew.map((m, i) => <TeamBadge key={`${m.name}-${i}`} m={m} code={`XF-${String(m.order).padStart(3, "0")}`} />)}
          <Link href="/careers" data-cursor="Open" className="card flex aspect-[0.68] flex-col items-center justify-center gap-4 border-dashed p-6 text-center transition-colors hover:border-[var(--accent)]">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--line-strong)]"><Icon name="plus" /></span>
            <span className="font-display text-[20px] font-semibold">Join the team</span>
            <span className="text-[14px] text-[var(--muted)]">See open roles</span>
          </Link>
        </div>
      </section>
    </>
  );
}
