import { z } from "zod";
import { portfolioSchema, type PortfolioCategory } from "@/lib/schemas";

/**
 * PORTFOLIO. Every item below is a PLACEHOLDER: replace with real projects (with client permission).
 * Metric values are null until real; the UI then shows "[__]" placeholders.
 * `series` (optional) = real data points for the SEO line chart.
 * `caseStudy` = file name in /content/case-studies (without .mdx), or null.
 */
const base = { cover: null, gallery: [] as string[], videoUrl: null, series: [] as number[], placeholder: true, caseStudy: null };

export const portfolio = z.array(portfolioSchema).parse([
  { ...base, slug: "sample-brand-identity", title: "[Brand identity project]", client: "[Client name]", category: "branding", services: ["Brand identity", "Stationery & print"], metrics: [], tools: ["Figma", "Illustrator"], year: 2026, featured: true, caseStudy: "sample-brand-identity" },
  { ...base, slug: "sample-seo-growth", title: "[SEO growth project]", client: "[Client name]", category: "seo", services: ["SEO", "Content"], metrics: [
      { label: "Organic traffic", before: null, after: null, unit: "visits/mo", period: "[__ months]" },
      { label: "Keywords in top 10", before: null, after: null, unit: "", period: "[__ months]" },
    ], tools: ["Search Console", "Ahrefs"], year: 2026, featured: true },
  { ...base, slug: "sample-meta-ads", title: "[Performance marketing project]", client: "[Client name]", category: "marketing", services: ["Performance marketing"], metrics: [
      { label: "Leads", before: null, after: null, unit: "", period: "[__ days]" },
      { label: "Cost per lead", before: null, after: null, unit: "PKR", period: "[__ days]" },
      { label: "ROAS", before: null, after: null, unit: "x", period: "[__ days]" },
      { label: "Orders", before: null, after: null, unit: "", period: "[__ days]" },
    ], tools: ["Meta Ads", "GA4"], year: 2026, featured: true },
  { ...base, slug: "sample-store-build", title: "[E-commerce website project]", client: "[Client name]", category: "websites", services: ["Website design & development"], metrics: [], tools: ["Next.js", "Shopify"], year: 2026, featured: true },
  { ...base, slug: "sample-packaging", title: "[Packaging design project]", client: "[Client name]", category: "packaging", services: ["Packaging"], metrics: [], tools: ["Illustrator", "Dielines"], year: 2026, featured: false },
  { ...base, slug: "sample-stationery", title: "[Stationery suite]", client: "[Client name]", category: "stationery", services: ["Stationery & print"], metrics: [], tools: ["InDesign"], year: 2026, featured: false },
  { ...base, slug: "sample-social", title: "[Social media creatives]", client: "[Client name]", category: "social", services: ["Social media & content"], metrics: [], tools: ["Figma", "CapCut"], year: 2026, featured: false },
  { ...base, slug: "sample-graphic", title: "[Campaign graphics]", client: "[Client name]", category: "graphic-design", services: ["Graphic design"], metrics: [], tools: ["Photoshop"], year: 2026, featured: false },
  { ...base, slug: "sample-product-film", title: "[Product film]", client: "[Client name]", category: "video", services: ["Video production"], metrics: [], tools: ["Premiere Pro", "DaVinci"], year: 2026, featured: false },
  { ...base, slug: "sample-reel", title: "[Launch reel]", client: "[Client name]", category: "video", services: ["Video production", "Social media & content"], metrics: [], tools: ["After Effects"], year: 2026, featured: false },
]);

export const portfolioFilters: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "branding", label: "Branding" },
  { id: "stationery", label: "Stationery" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "packaging", label: "Packaging" },
  { id: "websites", label: "Websites" },
  { id: "seo", label: "SEO Results" },
  { id: "marketing", label: "Marketing Results" },
  { id: "social", label: "Social Media" },
  { id: "video", label: "Video" },
];

export const categoryLabel = (c: PortfolioCategory) => portfolioFilters.find((f) => f.id === c)?.label ?? c;
export const getProject = (slug: string) => portfolio.find((p) => p.slug === slug);
