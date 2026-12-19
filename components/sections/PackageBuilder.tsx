"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, pillars } from "@/content/services";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Tick services; the summary passes the selection to the contact form. */
export function PackageBuilder() {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (slug: string) => setSel((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));
  const href = `/contact?services=${sel.join(",")}`;
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-8">
        {pillars.map((p) => (
          <fieldset key={p.id}>
            <legend className="mono mb-4 text-[var(--muted)]">{p.title}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {services.filter((s) => s.pillar === p.id).map((s) => {
                const on = sel.includes(s.slug);
                return (
                  <label key={s.slug} className={cn("card flex min-h-16 cursor-pointer items-center gap-4 p-4 transition-colors", on && "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_10%,var(--surface))]")}>
                    <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(s.slug)} />
                    <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent-2)]", on ? "border-[var(--accent)] bg-[var(--accent-strong)] text-white" : "border-[var(--line-strong)]")}>
                      {on && <Icon name="check" className="h-4 w-4" />}
                    </span>
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      <span className="block text-[13px] text-[var(--muted)]">{s.oneLiner}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <aside className="lg:col-span-4">
        <div className="card sticky top-28 p-6" aria-live="polite">
          <p className="mono text-[var(--muted)]">Your package</p>
          <p className="type-3 mt-3">{sel.length ? `${sel.length} service${sel.length > 1 ? "s" : ""} selected` : "Nothing selected yet"}</p>
          <ul className="mt-5 space-y-2">
            <AnimatePresence initial={false}>
              {sel.map((slug) => {
                const s = services.find((x) => x.slug === slug)!;
                return (
                  <motion.li key={slug} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-2 text-[15px]">
                    <span>{s.title}</span>
                    <button type="button" onClick={() => toggle(slug)} aria-label={`Remove ${s.title}`} className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] hover:text-[var(--text)]"><Icon name="close" className="h-4 w-4" /></button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <p className="mt-5 text-[13px] text-[var(--muted)]">{site.costNote}</p>
          <ButtonLink href={sel.length ? href : "/contact"} className="mt-6 w-full" aria-disabled={!sel.length}>Request quote</ButtonLink>
        </div>
      </aside>
    </div>
  );
}
