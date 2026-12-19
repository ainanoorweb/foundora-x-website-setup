"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, whatsappHref } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/motion/SplitText";
import { ButtonLink } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { CoreStatic } from "@/components/three/CoreStatic";
import { usePrefs } from "./Providers";
import { setStore } from "@/lib/store";

const columns = [
  { title: "Company", links: [["About", "/about"], ["Team", "/team"], ["Careers", "/careers"], ["Insights", "/insights"], ["Contact", "/contact"]] },
  { title: "Services", links: [...services.slice(0, 6).map((s) => [s.title, `/services/${s.slug}`]), ["All services", "/services"], ["Packages", "/packages"]] },
  { title: "The Network", links: [["Join as manufacturer", "/network/join?category=manufacturer"], ["Join as supplier", "/network/join?category=supplier"], ["Join as packaging", "/network/join?category=packaging"], ["Join as courier", "/network/join?category=courier"]] },
  { title: "Legal", links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Refund policy", "/refund-policy"]] },
];

function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [email, setEmail] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
    setState("sending");
    const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "newsletter", name: "Newsletter subscriber", email }) }).catch(() => null);
    setState(res?.ok ? "ok" : "error");
  }
  if (state === "ok") return <p className="text-[15px] text-[var(--accent-2)]">Thanks, you&apos;re on the list.</p>;
  return (
    <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
      <label htmlFor="nl-email" className="mono text-[11px] text-[var(--muted)]">Newsletter</label>
      <div className="flex gap-2">
        <input
          id="nl-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "nl-err" : undefined}
          className="min-h-12 w-full min-w-0 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-5 text-[15px] focus:border-[var(--accent)] focus:outline-none"
        />
        <button type="submit" disabled={state === "sending"} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-strong)] text-white" aria-label="Subscribe">
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
      {state === "error" && <p id="nl-err" role="alert" className="text-[13px] text-[var(--danger)]">Please enter a valid email.</p>}
    </form>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { reduced, setReduced } = usePrefs();

  useEffect(() => {
    if (!ref.current) return;
    const statement = ref.current.querySelector("[data-footer-statement]");
    if (!statement) return;
    const io = new IntersectionObserver(([e]) => setStore({ footerVisible: e.isIntersecting }), { threshold: 0.35 });
    io.observe(statement);
    return () => {
      io.disconnect();
      setStore({ footerVisible: false });
    };
  }, []);

  const year = new Date().getFullYear();
  const addr = site.address;

  return (
    <footer id="site-footer" ref={ref} className="relative z-10 border-t border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_88%,transparent)]">
      <div className="container-x">
        <div data-footer-statement className="grid min-h-[60vh] items-center gap-10 py-24 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="mono mb-6 text-[var(--muted)]">{site.tagline}</p>
            <SplitText as="p" text="Let's build your brand." className="type-1 font-display font-semibold" highlight={[3]} />
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/start" size="lg">Start your brand</ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="secondary">Talk to us</ButtonLink>
            </div>
          </div>
          <div className="relative hidden aspect-square md:col-span-5 md:block">
            <CoreStatic className="absolute inset-[15%]" />
          </div>
        </div>

        <div className="grid gap-12 border-t border-[var(--line)] py-16 md:grid-cols-12">
          <div className="space-y-6 md:col-span-4">
            <Logo />
            <p className="max-w-sm text-[15px] text-[var(--muted)]">{site.description}</p>
            <ul className="space-y-3 text-[15px]">
              <li><a className="flex min-h-11 items-center gap-3 hover:text-[var(--accent-2)]" href={whatsappHref()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" className="text-[var(--muted)]" />WhatsApp</a></li>
              <li><a className="flex min-h-11 items-center gap-3 hover:text-[var(--accent-2)]" href={`tel:${site.phone.replace(/\s/g, "")}`}><Icon name="phone" className="text-[var(--muted)]" />{site.phone}</a></li>
              <li><a className="flex min-h-11 items-center gap-3 hover:text-[var(--accent-2)]" href={`mailto:${site.email}`}><Icon name="mail" className="text-[var(--muted)]" />{site.email}</a></li>
              <li className="flex gap-3"><Icon name="pin" className="mt-0.5 text-[var(--muted)]" /><span>{addr.street}, {addr.city}, {addr.country}</span></li>
              <li className="flex gap-3"><Icon name="clock" className="mt-0.5 text-[var(--muted)]" /><span>{site.officeHours.map((h) => `${h.days}: ${h.hours}`).join(" · ")}</span></li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="mono mb-4 text-[11px] text-[var(--muted)]">{c.title}</h2>
                <ul className="space-y-1">
                  {c.links.map(([label, href]) => (
                    <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-[14.5px] transition-colors hover:text-[var(--accent-2)]">{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-10 border-t border-[var(--line)] py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[16/9] overflow-hidden rounded-[20px] border border-[var(--line)]">
              {site.mapEmbedUrl ? (
                <iframe src={site.mapEmbedUrl} title={`${site.name} office location`} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <Placeholder label="[Map embed: add mapEmbedUrl in content/site.ts]" />
              )}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 md:col-span-7">
            <Newsletter />
            <div className="flex flex-wrap items-center gap-2">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} className="mono inline-flex min-h-11 items-center rounded-full border border-[var(--line-strong)] px-4 text-[11px] hover:border-[var(--text)]" {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] py-8 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© {year} {site.name}. All rights reserved.</p>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <span>Reduce motion</span>
            <button
              type="button"
              role="switch"
              aria-checked={reduced}
              onClick={() => setReduced(!reduced)}
              className={`relative h-7 w-12 rounded-full border border-[var(--line-strong)] transition-colors ${reduced ? "bg-[var(--accent-strong)]" : "bg-[var(--surface-2)]"}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${reduced ? "left-6" : "left-1"}`} />
              <span className="sr-only">Reduce motion</span>
            </button>
          </label>
        </div>
      </div>
    </footer>
  );
}
