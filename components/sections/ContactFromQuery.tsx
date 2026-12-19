"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, IAM } from "./ContactForm";
import { services } from "@/content/services";
import { packages } from "@/content/packages";

/** Reads ?service=, ?services=a,b, ?packages=a,b, ?partner=id, ?iam= to prefill the contact form. */
export function ContactFromQuery() {
  const q = useSearchParams();
  const list = (k: string) => (q.get(k) ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const svc = [...list("service"), ...list("services")].filter((s) => services.some((x) => x.slug === s));
  const pkgs = list("packages").filter((p) => packages.some((x) => x.id === p));
  const iamParam = q.get("iam");
  const iam = IAM.some((i) => i.value === iamParam) ? (iamParam as (typeof IAM)[number]["value"]) : q.get("partner") ? "founder" : "founder";
  return <ContactForm key={q.toString()} defaultServices={svc} defaultPackages={pkgs} partnerId={q.get("partner")} defaultIam={iam} type={svc.length || pkgs.length ? "quote" : "contact"} />;
}
