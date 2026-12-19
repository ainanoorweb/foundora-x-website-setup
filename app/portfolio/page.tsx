import { Suspense } from "react";
import { portfolio } from "@/content/portfolio";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioBrowser } from "@/components/sections/portfolio/PortfolioBrowser";
import { FeaturedHero } from "@/components/sections/portfolio/FeaturedHero";
import { VideoReel } from "@/components/sections/portfolio/VideoReel";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Portfolio", description: "Branding, packaging, websites, SEO and marketing results, social media and video by Foundora X.", path: "/portfolio" });

export default function PortfolioPage() {
  const featured = portfolio.find((p) => p.featured) ?? portfolio[0];
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work that moves brands forward." highlight={[3]} crumbs={[{ name: "Portfolio", href: "/portfolio" }]} />
      {featured && <section className="container-x pb-16"><FeaturedHero p={featured} /></section>}
      <section className="container-x pb-24">
        <Suspense fallback={null}><PortfolioBrowser /></Suspense>
      </section>
      <section className="section-y pt-0">
        <div className="container-x mb-10"><SectionHeader eyebrow="Video" title="The reel." /></div>
        <VideoReel />
      </section>
      <CtaBand title="Want results like these?" />
    </>
  );
}
