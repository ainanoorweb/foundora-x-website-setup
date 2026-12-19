import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqJsonLd } from "@/lib/seo";

export function FaqSection({ items, title = "Questions, answered.", eyebrow = "FAQ" }: { items: { q: string; a: string }[]; title?: string; eyebrow?: string }) {
  if (!items.length) return null;
  return (
    <section className="container-x section-y">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeader eyebrow={eyebrow} title={title} /></div>
        <div className="lg:col-span-8"><Accordion items={items} /></div>
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </section>
  );
}
