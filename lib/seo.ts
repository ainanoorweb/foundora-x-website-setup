import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteUrl } from "./utils";

export function pageMeta({ title, description, path = "/" }: { title: string; description?: string; path?: string }): Metadata {
  const desc = description ?? site.description;
  return {
    title,
    description: desc,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: { title: `${title} | ${site.name}`, description: desc, url: `${siteUrl}${path}`, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description: desc },
  };
}

export function organizationJsonLd() {
  const addr = site.address;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      email: site.email,
      telephone: site.phone,
      sameAs: site.socials.map((s) => s.href).filter((h) => h.startsWith("http")),
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: site.name,
      url: siteUrl,
      telephone: site.phone,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: addr.street,
        addressLocality: addr.city,
        addressRegion: addr.region,
        postalCode: addr.postalCode,
        addressCountry: "PK",
      },
      openingHours: site.officeHours.map((h) => `${h.days} ${h.hours}`),
      currenciesAccepted: "PKR",
    },
  ];
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteUrl}${it.href}` })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
