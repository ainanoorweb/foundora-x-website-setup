import { CoreMode } from "@/components/three/CoreMode";
import { Journey } from "@/components/sections/home/Chapters";
import { TwoTracks } from "@/components/sections/home/TwoTracks";
import { ServicesBento } from "@/components/sections/home/ServicesBento";
import { NetworkPreview } from "@/components/sections/home/NetworkPreview";
import { FeaturedPortfolio } from "@/components/sections/home/FeaturedPortfolio";
import { BrandsMarquee } from "@/components/sections/home/BrandsMarquee";
import { Process30 } from "@/components/sections/home/Process30";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { FounderNote } from "@/components/sections/home/FounderNote";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { faq } from "@/content/faq";

export default function Home() {
  return (
    <>
      <CoreMode mode="home" />
      <Journey />
      <TwoTracks />
      <ServicesBento />
      <NetworkPreview />
      <FeaturedPortfolio />
      <BrandsMarquee />
      <Process30 />
      <Testimonials />
      <FounderNote />
      <FaqSection items={faq} />
      <CtaBand />
    </>
  );
}
