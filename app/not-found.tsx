import { CoreMode } from "@/components/three/CoreMode";
import { CoreStatic } from "@/components/three/CoreStatic";
import { SplitText } from "@/components/motion/SplitText";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <CoreMode mode="broken" />
      <section className="container-x relative flex min-h-[100svh] flex-col items-center justify-end pb-24 pt-32 text-center md:pb-32">
        <CoreStatic className="absolute left-1/2 top-[18%] h-[30vh] w-[30vh] -translate-x-1/2 rotate-12 opacity-70" />
        <p className="mono mb-6 text-[var(--muted)]">Error 404</p>
        <SplitText as="h1" immediate text="This page went off the map." className="type-1 max-w-4xl text-balance" highlight={[4, 5]} />
        <p className="mt-6 max-w-md text-[var(--muted)]">The link may be broken or the page may have moved. Let&apos;s get you back on route.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </section>
    </>
  );
}
