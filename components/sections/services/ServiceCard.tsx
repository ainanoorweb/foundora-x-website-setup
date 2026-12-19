import Link from "next/link";
import type { Service } from "@/lib/schemas";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { TiltCard } from "@/components/motion/TiltCard";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <TiltCard className="h-full rounded-[20px]">
      <article className="card flex h-full flex-col gap-6 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent-2)]"><Icon name={s.icon} /></span>
          <span className="mono text-[10.5px] text-[var(--muted)]"><Icon name="clock" className="mr-1 inline h-3.5 w-3.5" />{s.timeline}</span>
        </div>
        <div>
          {s.headlineResult && <p className="mb-2 font-display text-[24px] font-semibold text-[var(--gold)]">{s.headlineResult}</p>}
          <h3 className="font-display text-[24px] font-semibold tracking-[-0.01em]">
            <Link href={`/services/${s.slug}`} className="hover:text-[var(--accent-2)]">{s.title}</Link>
          </h3>
          <p className="mt-2 text-[var(--muted)]">{s.oneLiner}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {s.bestFor.map((b) => <Badge key={b}>{b}</Badge>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <ButtonLink href={`/services/${s.slug}`} variant="secondary" cursor="Open">Learn more</ButtonLink>
          <ButtonLink href={`/contact?service=${s.slug}`} variant="ghost" icon="arrow-up-right" className="px-4">Get a quote</ButtonLink>
        </div>
      </article>
    </TiltCard>
  );
}
