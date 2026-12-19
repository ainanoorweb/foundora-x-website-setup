import { jobs } from "@/content/jobs";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { CareerApply } from "@/components/sections/CareerApply";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Careers", description: "Help build real brands across Pakistan. Open roles at Foundora X.", path: "/careers" });

const why = [
  { t: "Real brands, real results", b: "Your work ships, sells and gets delivered. You see the impact every month." },
  { t: "End-to-end exposure", b: "Work alongside sourcing, packaging, design, web and sales in one team." },
  { t: "Calm, focused culture", b: "Clear briefs, honest feedback and no busywork." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build brands with us." highlight={[1]} body="We're a small team that launches and fixes real businesses. If you care about craft and outcomes, we'd like to hear from you." crumbs={[{ name: "Careers", href: "/careers" }]} />
      <section className="container-x pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.06} className="card p-8">
              <span className="mono text-[var(--accent-2)]">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="type-3 mt-6">{w.t}</h2>
              <p className="mt-3 text-[var(--muted)]">{w.b}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x section-y pt-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeader eyebrow="Perks" title="What you get." /></div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {site.perks.map((p) => <li key={p} className="card flex items-center gap-4 p-5"><Icon name="check" className="text-[var(--accent-2)]" />{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="container-x section-y pt-0">
        <SectionHeader eyebrow="Open roles" title={jobs.length ? `${jobs.length} open role${jobs.length > 1 ? "s" : ""}` : "No open roles right now"} />
        <div className="mt-12">
          {jobs.length ? (
            <Accordion
              items={jobs.map((j) => ({
                q: `${j.title}`,
                a: (
                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-2"><Badge>{j.type}</Badge><Badge>{j.location}</Badge></div>
                    <p>{j.summary}</p>
                    <ul className="list-disc space-y-1 pl-5">{j.details.map((d) => <li key={d}>{d}</li>)}</ul>
                    <div className="card p-6"><CareerApply role={j.title} id={j.id} /></div>
                  </div>
                ),
              }))}
            />
          ) : (
            <div className="card flex flex-col items-center gap-4 p-12 text-center">
              <p className="type-3">No open roles right now — send us your portfolio.</p>
              <ButtonLink href={`mailto:${site.email}?subject=Portfolio`}>Email your portfolio</ButtonLink>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
