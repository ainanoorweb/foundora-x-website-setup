import { notFound } from "next/navigation";
import { partnersBy, partnerCategories } from "@/content/partners";
import type { PartnerCategory } from "@/lib/schemas";
import { PageHero } from "@/components/sections/PageHero";
import { CategoryArt } from "@/components/sections/network/CategoryArt";
import { Directory } from "@/components/sections/network/Directory";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";

const MAP: Record<string, PartnerCategory> = { manufacturers: "manufacturer", suppliers: "supplier", packaging: "packaging" };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(MAP).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = MAP[category];
  if (!c) return {};
  return pageMeta({ title: `${partnerCategories[c].plural} · The Network`, description: partnerCategories[c].blurb, path: `/network/${category}` });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = MAP[category];
  if (!c) notFound();
  const meta = partnerCategories[c];
  const items = partnersBy(c);
  return (
    <>
      <PageHero
        eyebrow={`The Network · ${meta.plural}`}
        title={`${meta.plural} community`}
        body={`${meta.blurb} Browse by niche, city and MOQ, then work with any partner through Foundora X.`}
        crumbs={[{ name: "The Network", href: "/network" }, { name: meta.plural, href: `/network/${category}` }]}
        visual={<CategoryArt category={c} />}
      />
      <section className="container-x pb-24"><Directory items={items} category={c} /></section>
      <CtaBand title={`Are you a ${meta.title.toLowerCase()}?`} body="Apply to join the Network. We visit, check samples and references, then start sending prepared founders your way." primary={{ label: "Apply to join", href: `/network/join?category=${c}` }} secondary={null} />
    </>
  );
}
