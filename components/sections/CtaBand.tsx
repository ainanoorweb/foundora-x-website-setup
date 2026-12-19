import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { XMark } from "@/components/ui/Logo";

export function CtaBand({
  title = "Ready to build something real?",
  body = "Tell us where you are. We'll map the fastest honest route from here to the doorstep.",
  primary = { label: "Start your brand", href: "/start" },
  secondary = { label: "Fix my business", href: "/audit" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="container-x py-[clamp(64px,8vw,120px)]">
      <div className="card relative overflow-hidden px-6 py-16 text-center sm:px-12 md:py-24">
        <div className="glow left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 bg-[var(--accent)]" aria-hidden />
        <XMark className="absolute -right-10 -top-10 h-56 w-56 opacity-[0.06]" />
        <div className="relative">
          <SplitText text={title} className="type-2 mx-auto max-w-3xl text-balance" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-xl text-[var(--muted)]">{body}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Magnetic>
                <ButtonLink href={primary.href} size="lg">{primary.label}</ButtonLink>
              </Magnetic>
              {secondary && <ButtonLink href={secondary.href} size="lg" variant="secondary">{secondary.label}</ButtonLink>}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
