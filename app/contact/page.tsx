import { Suspense } from "react";
import { site, whatsappHref } from "@/content/site";
import { ContactFromQuery } from "@/components/sections/ContactFromQuery";
import { SplitText } from "@/components/motion/SplitText";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Placeholder } from "@/components/ui/Placeholder";
import { Icon } from "@/components/ui/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Contact", description: "Talk to Foundora X on WhatsApp, phone or email, or send us a message about your brand.", path: "/contact" });

export default function ContactPage() {
  const addr = site.address;
  const cards = [
    { icon: "whatsapp", label: "WhatsApp", value: "Chat with us", href: whatsappHref() },
    { icon: "phone", label: "Call", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "pin", label: "Office", value: `${addr.street}, ${addr.city}`, href: site.mapLink ?? undefined },
  ];
  return (
    <section className="container-x pb-24 pt-36 md:pt-44">
      <div className="mb-10"><Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} /></div>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitText as="h1" immediate text="Let's build something real." className="type-1 text-balance" highlight={[3]} />
          <p className="mt-6 max-w-md text-[var(--muted)]">{site.replyPromise}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {cards.map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} className="text-[var(--accent-2)]" />
                  <span className="mono mt-4 block text-[10.5px] text-[var(--muted)]">{c.label}</span>
                  <span className="mt-1 block break-words">{c.value}</span>
                </>
              );
              return c.href ? (
                <a key={c.label} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="card block p-5 transition-colors hover:border-[var(--line-strong)]">{inner}</a>
              ) : (
                <div key={c.label} className="card p-5">{inner}</div>
              );
            })}
          </div>
          <div className="card mt-3 p-5">
            <Icon name="clock" className="text-[var(--accent-2)]" />
            <span className="mono mt-4 block text-[10.5px] text-[var(--muted)]">Hours</span>
            {site.officeHours.map((h) => <span key={h.days} className="mt-1 block">{h.days}: {h.hours}</span>)}
          </div>
          <div className="mt-3 aspect-[16/10] overflow-hidden rounded-[20px] border border-[var(--line)]">
            {site.mapEmbedUrl ? <iframe src={site.mapEmbedUrl} title="Office location map" className="h-full w-full" loading="lazy" /> : <Placeholder label="[Map embed]" />}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="card p-6 md:p-10">
            <Suspense fallback={null}><ContactFromQuery /></Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
