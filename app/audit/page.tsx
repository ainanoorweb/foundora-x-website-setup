import { PageHero } from "@/components/sections/PageHero";
import { AuditForm } from "@/components/sections/audit/AuditForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Business audit", description: "Rate six stages of your business, find the weakest link and request a written action plan.", path: "/audit" });

export default function AuditPage() {
  return (
    <>
      <PageHero eyebrow="Track B · Fix" title="Is something holding your business back?" highlight={[2]} body="Sourcing, packaging, delivery, online presence, marketing or sales: one weak stage can stall everything. Start with a two-minute self-diagnosis." crumbs={[{ name: "Business audit", href: "/audit" }]} />
      <section className="container-x pb-32"><div className="card p-6 md:p-12"><AuditForm /></div></section>
    </>
  );
}
