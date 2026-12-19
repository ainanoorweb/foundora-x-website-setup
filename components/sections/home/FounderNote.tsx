import { founder } from "@/content/team";
import { MediaOr } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeader";

export function FounderNote({ eyebrow = "Founder's note" }: { eyebrow?: string }) {
  if (!founder) return null;
  return (
    <section className="container-x section-y">
      <div className="grid items-center gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="aspect-[4/5] overflow-hidden rounded-[20px]">
            <MediaOr src={founder.photo} alt={`${founder.name}, ${founder.role}`} label="[Founder photo]" />
          </div>
        </Reveal>
        <div className="md:col-span-8">
          <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
          <Reveal>
            <blockquote className="font-display text-[clamp(26px,3.2vw,48px)] font-medium leading-[1.15] tracking-[-0.02em] text-balance">
              <span className="text-[var(--gold)]">“</span>{founder.quote}<span className="text-[var(--gold)]">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 font-display text-[32px] italic text-[var(--accent-text)]" style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>{founder.name}</p>
            <p className="mono mt-2 text-[var(--muted)]">{founder.role}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
