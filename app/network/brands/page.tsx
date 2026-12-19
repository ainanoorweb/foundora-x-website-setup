import { PageHero } from "@/components/sections/PageHero";
import { BrandsGrid } from "@/components/sections/network/BrandsGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Brands built with Foundora X", description: "Brands launched (Track A) and businesses fixed (Track B) with Foundora X.", path: "/network/brands" });

export default function BrandsPage() {
  return (
    <>
      <PageHero eyebrow="The Network · Brands" title="Brands built with Foundora X." highlight={[3, 4]} body="Every brand here was launched or fixed with the Network and our digital team. Shown with permission." crumbs={[{ name: "The Network", href: "/network" }, { name: "Brands", href: "/network/brands" }]} />
      <section className="container-x pb-24"><BrandsGrid /></section>
      <CtaBand title="Your brand could be next." />
    </>
  );
}
