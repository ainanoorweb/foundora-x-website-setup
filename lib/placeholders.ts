import { site } from "@/content/site";
import { partners } from "@/content/partners";
import { portfolio } from "@/content/portfolio";
import { team } from "@/content/team";
import { brands } from "@/content/brands";
import { testimonials } from "@/content/testimonials";

/** Lists the content that is still placeholder (for the dev banner and README checklist). */
export function placeholderReport() {
  const items: string[] = [];
  if (site.placeholder) items.push("site.ts — contact details, address, map, hours, mission, vision, story");
  const stats = site.stats.filter((s) => s.placeholder || s.value === null).length;
  if (stats) items.push(`site.ts — ${stats} hero stats`);
  if (site.salesSample.placeholder) items.push("site.ts — sample sales report values");
  const p = partners.filter((x) => x.placeholder).length;
  if (p) items.push(`partners.ts — ${p} partners`);
  const pf = portfolio.filter((x) => x.placeholder).length;
  if (pf) items.push(`portfolio.ts — ${pf} projects`);
  const t = team.filter((x) => x.placeholder).length;
  if (t) items.push(`team.ts — ${t} team members`);
  const b = brands.filter((x) => x.placeholder).length;
  if (b) items.push(`brands.ts — ${b} brands`);
  if (testimonials.length === 0) items.push("testimonials.ts — empty (section hidden)");
  return items;
}
