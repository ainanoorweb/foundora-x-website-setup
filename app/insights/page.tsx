import { getPosts } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { InsightsList } from "@/components/sections/insights/InsightsList";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Insights", description: "Guides on starting a brand, sourcing, packaging, marketing, SEO and e-commerce in Pakistan.", path: "/insights" });

export default function InsightsPage() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const posts = getPosts().map(({ content, ...meta }) => meta);
  return (
    <>
      <PageHero eyebrow="Insights" title="Notes from the journey." highlight={[3]} body="Practical, honest guides for founders building in Pakistan." crumbs={[{ name: "Insights", href: "/insights" }]} />
      <section className="container-x pb-24"><InsightsList posts={posts} /></section>
      <CtaBand />
    </>
  );
}
