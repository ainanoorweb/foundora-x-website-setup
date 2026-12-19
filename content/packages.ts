import { z } from "zod";
import { packageSchema } from "@/lib/schemas";

/** PACKAGES: set `startingPrice` (e.g. "PKR 150,000") to show it; null shows "Custom quote". */
export const packages = z.array(packageSchema).parse([
  {
    id: "brand-discovery",
    name: "Brand Discovery",
    forWho: "Founders with an idea, a budget or just ambition.",
    includes: ["Questionnaire and discovery call", "Niche and product research", "Margin model", "Launch roadmap"],
    pricingModel: "One-time",
    startingPrice: null,
  },
  {
    id: "launch-kit",
    name: "Launch Kit",
    forWho: "Founders ready to launch a new brand end to end.",
    includes: ["Sourcing or manufacturing", "Packaging", "Brand identity", "Website or store", "Launch content and ads setup"],
    pricingModel: "Project",
    startingPrice: null,
    featured: true,
  },
  {
    id: "growth-retainer",
    name: "Growth Retainer",
    forWho: "Live brands that want steady monthly growth.",
    includes: ["Social media and content", "Performance marketing", "SEO", "Monthly report and strategy call"],
    pricingModel: "Monthly",
    startingPrice: null,
  },
  {
    id: "fulfilment",
    name: "Fulfilment",
    forWho: "Brands that want packing, delivery and COD handled.",
    includes: ["Packing workflow", "Courier booking and tracking", "COD reconciliation", "Returns handling"],
    pricingModel: "Per order / monthly",
    startingPrice: null,
  },
  {
    id: "business-audit",
    name: "Business Audit",
    forWho: "Existing businesses that feel stuck.",
    includes: ["Self-diagnosis and audit call", "Stage-by-stage scorecard", "Written action plan"],
    pricingModel: "One-time",
    startingPrice: null,
  },
  {
    id: "a-la-carte",
    name: "À la carte",
    forWho: "Pick exactly the services you need.",
    includes: ["Any single service", "Scoped quote", "Upgrade to a package any time"],
    pricingModel: "Per service",
    startingPrice: null,
  },
]);
