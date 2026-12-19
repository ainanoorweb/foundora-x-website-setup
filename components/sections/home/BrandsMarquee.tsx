import { brands } from "@/content/brands";
import { Marquee } from "@/components/motion/Marquee";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { XMark } from "@/components/ui/Logo";

export function BrandsMarquee() {
  if (!brands.length) return null;
  return (
    <section className="py-16" aria-label="Brands we've built">
      <div className="container-x mb-8"><Eyebrow>Brands we&apos;ve built and helped</Eyebrow></div>
      <Marquee speed={45}>
        {brands.map((b, i) => (
          <div key={`${b.name}-${i}`} className={`flex h-24 w-56 shrink-0 items-center justify-center gap-3 rounded-[20px] border ${b.placeholder ? "border-dashed border-[var(--line-strong)]" : "border-[var(--line)]"} px-6`}>
            {b.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.logo} alt={b.name} className="max-h-12 w-auto opacity-80" />
            ) : (
              <>
                <XMark className="h-5 w-5 opacity-30" />
                <span className="mono text-[11px] text-[var(--muted)]">{b.placeholder ? "[Client logo]" : b.name}</span>
              </>
            )}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
