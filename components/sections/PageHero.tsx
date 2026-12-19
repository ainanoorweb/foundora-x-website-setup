import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  body,
  crumbs,
  children,
  className,
  highlight,
  visual,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  crumbs?: { name: string; href: string }[];
  children?: React.ReactNode;
  className?: string;
  highlight?: number[];
  visual?: React.ReactNode;
}) {
  return (
    <section className={cn("container-x relative pb-16 pt-36 md:pb-24 md:pt-44", className)}>
      {crumbs && <div className="mb-10"><Breadcrumbs items={crumbs} /></div>}
      <div className={cn(visual && "grid items-center gap-12 lg:grid-cols-12")}>
        <div className={cn(visual ? "lg:col-span-7" : "max-w-5xl")}>
          {eyebrow && (
            <p className="mono mb-6 flex items-center gap-3 text-[var(--muted)]">
              <span className="h-px w-8 bg-[var(--accent-2)]" aria-hidden />
              {eyebrow}
            </p>
          )}
          <SplitText as="h1" immediate text={title} className="type-1 text-balance" highlight={highlight} delay={0.1} />
          {body && (
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-2xl text-[clamp(17px,1.4vw,20px)] text-[var(--muted)]">{body}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.4} className="mt-10">{children}</Reveal>}
        </div>
        {visual && <div className="relative lg:col-span-5">{visual}</div>}
      </div>
    </section>
  );
}
