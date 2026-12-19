import { notFound } from "next/navigation";
import { getMdx } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { Mdx } from "@/components/ui/Mdx";

export function LegalPage({ slug, title }: { slug: string; title: string }) {
  const doc = getMdx("legal", slug);
  if (!doc) notFound();
  return (
    <>
      <PageHero eyebrow={`Legal · Updated ${doc.data.updated ?? ""}`} title={String(doc.data.title ?? title)} crumbs={[{ name: title, href: `/${slug}` }]} />
      <section className="container-x pb-32"><Mdx source={doc.content} /></section>
    </>
  );
}
