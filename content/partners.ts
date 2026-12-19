import { z } from "zod";
import { partnerSchema, type PartnerCategory } from "@/lib/schemas";

/**
 * THE NETWORK: partner directory.
 * `public: false` hides the name (category, city and niche are still shown).
 * All entries below are PLACEHOLDERS. Replace them with real, vetted partners.
 */
const ph = { placeholder: true, logo: null, photos: [] as string[] };

export const partners = z.array(partnerSchema).parse([
  { ...ph, id: "mfg-01", category: "manufacturer", name: "[Manufacturer A]", public: false, niches: ["Clothing", "Activewear"], city: "Faisalabad", capabilities: ["Cut & sew", "Embroidery", "Private label"], moq: 100, verified: false, since: null },
  { ...ph, id: "mfg-02", category: "manufacturer", name: "[Manufacturer B]", public: false, niches: ["Leather goods"], city: "Lahore", capabilities: ["Bags", "Wallets", "Custom hardware"], moq: 50, verified: false, since: null },
  { ...ph, id: "mfg-03", category: "manufacturer", name: "[Manufacturer C]", public: false, niches: ["Skincare", "Cosmetics"], city: "Karachi", capabilities: ["Formulation", "Filling", "Labelling"], moq: 300, verified: false, since: null },
  { ...ph, id: "mfg-04", category: "manufacturer", name: "[Manufacturer D]", public: false, niches: ["Sports goods"], city: "Sialkot", capabilities: ["Stitching", "Custom branding"], moq: 200, verified: false, since: null },
  { ...ph, id: "sup-01", category: "supplier", name: "[Supplier A]", public: false, niches: ["Home décor"], city: "Lahore", capabilities: ["Ready stock", "Drop-ship"], moq: 20, verified: false, since: null },
  { ...ph, id: "sup-02", category: "supplier", name: "[Supplier B]", public: false, niches: ["Tech accessories"], city: "Karachi", capabilities: ["Import", "Wholesale"], moq: 50, verified: false, since: null },
  { ...ph, id: "sup-03", category: "supplier", name: "[Supplier C]", public: false, niches: ["Kitchenware", "Home décor"], city: "Gujranwala", capabilities: ["Ready stock", "Custom colours"], moq: 100, verified: false, since: null },
  { ...ph, id: "pkg-01", category: "packaging", name: "[Packaging vendor A]", public: false, niches: ["Mailer boxes", "Rigid boxes"], city: "Lahore", capabilities: ["Offset print", "Foiling", "Die-cut"], moq: 500, verified: false, since: null },
  { ...ph, id: "pkg-02", category: "packaging", name: "[Packaging vendor B]", public: false, niches: ["Labels", "Pouches"], city: "Karachi", capabilities: ["Digital print", "Stand-up pouches"], moq: 1000, verified: false, since: null },
  { ...ph, id: "pkg-03", category: "packaging", name: "[Packaging vendor C]", public: false, niches: ["Paper bags", "Tissue"], city: "Islamabad", capabilities: ["Custom sizes", "Eco materials"], moq: 300, verified: false, since: null },
  { ...ph, id: "cou-01", category: "courier", name: "[Courier partner A]", public: false, niches: ["Nationwide"], city: "Nationwide", capabilities: ["COD", "Tracking"], moq: null, verified: false, since: null,
    courier: { coverage: ["Lahore", "Karachi", "Islamabad", "Faisalabad", "Multan"], codCycle: null, sameDay: null, overnight: true, returns: true } },
  { ...ph, id: "cou-02", category: "courier", name: "[Courier partner B]", public: false, niches: ["Nationwide"], city: "Nationwide", capabilities: ["COD", "Returns"], moq: null, verified: false, since: null,
    courier: { coverage: ["Karachi", "Hyderabad", "Quetta", "Multan"], codCycle: null, sameDay: null, overnight: null, returns: true } },
  { ...ph, id: "cou-03", category: "courier", name: "[Courier partner C]", public: false, niches: ["Intra-city"], city: "Lahore", capabilities: ["Same-day"], moq: null, verified: false, since: null,
    courier: { coverage: ["Lahore", "Islamabad", "Peshawar", "Sialkot"], codCycle: null, sameDay: true, overnight: null, returns: null } },
]);

export const partnerCategories: Record<PartnerCategory, { title: string; plural: string; slug: string; color: string; blurb: string }> = {
  manufacturer: { title: "Manufacturer", plural: "Manufacturers", slug: "manufacturers", color: "var(--accent-2)", blurb: "Factories that make your own designs, from cut-and-sew to formulation." },
  supplier: { title: "Supplier", plural: "Suppliers", slug: "suppliers", color: "var(--accent)", blurb: "Wholesalers and importers with ready stock and low MOQs." },
  packaging: { title: "Packaging", plural: "Packaging", slug: "packaging", color: "var(--gold)", blurb: "Printers and box makers for mailers, labels, pouches and inserts." },
  courier: { title: "Courier", plural: "Couriers", slug: "couriers", color: "var(--text)", blurb: "Delivery partners for nationwide COD, tracking and returns." },
};

export const partnersBy = (c: PartnerCategory) => partners.filter((p) => p.category === c);
export const partnerDisplayName = (p: { public: boolean; name: string; category: PartnerCategory; city: string }) =>
  p.public ? p.name : `${partnerCategories[p.category].title} · ${p.city}`;
