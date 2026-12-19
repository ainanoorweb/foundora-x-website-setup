"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuditWheel, STAGES } from "./AuditWheel";
import { Input, Label, FieldError, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { submitLead } from "@/lib/submit";
import { site } from "@/content/site";

const schema = z.object({
  business: z.string().trim().min(2, "Please enter your business name"),
  links: z.string().trim().max(500),
  sells: z.string().trim().min(2, "Tell us what you sell"),
  orders: z.string().min(1, "Please choose a range"),
  challenge: z.string().trim().min(10, "A sentence or two helps us prepare"),
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(10, "Please enter a valid phone / WhatsApp number"),
  email: z.string().trim().email("Please enter a valid email").or(z.literal("")),
  website: z.string().max(0),
});
type V = z.infer<typeof schema>;

const ORDERS = ["Under 50 / month", "50 – 200 / month", "200 – 1,000 / month", "1,000+ / month", "Not selling yet"];

export function AuditForm() {
  const [ratings, setRatings] = useState<number[]>(STAGES.map(() => 3));
  const [res, setRes] = useState<{ ok?: boolean; error?: string }>({});
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema), defaultValues: { website: "", links: "", email: "" } });

  if (res.ok)
    return (
      <SuccessCheck title="Audit request received." body={site.replyPromise}>
        <ol className="mt-10 grid max-w-3xl gap-3 text-left md:grid-cols-3">
          {[["01", "Audit call", "A 30–45 minute call to walk through your numbers and channels."], ["02", "Review", "We review your stages against your self-diagnosis."], ["03", "Action plan", "A written, prioritised plan you can run with us or alone."]].map(([n, t, b]) => (
            <li key={n} className="card p-5"><span className="mono text-[var(--accent-2)]">{n}</span><p className="mt-3 font-display text-[18px] font-semibold">{t}</p><p className="mt-1 text-[14px] text-[var(--muted)]">{b}</p></li>
          ))}
        </ol>
      </SuccessCheck>
    );

  const e = (k: keyof V) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `au-${k}-err` } : {});
  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (v) =>
        setRes(
          await submitLead({
            type: "audit",
            name: v.name,
            phone: v.phone,
            email: v.email,
            website: v.website,
            message: v.challenge,
            data: { business: v.business, links: v.links, sells: v.sells, orders: v.orders, ratings: Object.fromEntries(STAGES.map((s, i) => [s, ratings[i]])) },
          }),
        ),
      )}
      className="space-y-16"
    >
      <div>
        <p className="mono mb-3 text-[var(--muted)]">Step 1 · Self-diagnosis</p>
        <h2 className="type-2 mb-10">Rate each stage of your business.</h2>
        <AuditWheel ratings={ratings} onChange={(i, v) => setRatings((r) => r.map((x, j) => (j === i ? v : x)))} />
      </div>
      <div>
        <p className="mono mb-3 text-[var(--muted)]">Step 2 · About your business</p>
        <h2 className="type-2 mb-10">Tell us the basics.</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div><Label htmlFor="au-business">Business name</Label><Input id="au-business" {...register("business")} {...e("business")} /><FieldError id="au-business-err" message={errors.business?.message} /></div>
          <div><Label htmlFor="au-links" optional>Website / social links</Label><Input id="au-links" placeholder="https://instagram.com/…" {...register("links")} /></div>
          <div><Label htmlFor="au-sells">What you sell</Label><Input id="au-sells" {...register("sells")} {...e("sells")} /><FieldError id="au-sells-err" message={errors.sells?.message} /></div>
          <div><Label htmlFor="au-orders">Monthly orders</Label><Select id="au-orders" {...register("orders")} {...e("orders")}><option value="">Select a range</option>{ORDERS.map((o) => <option key={o}>{o}</option>)}</Select><FieldError id="au-orders-err" message={errors.orders?.message} /></div>
          <div className="md:col-span-2"><Label htmlFor="au-challenge">Biggest challenge</Label><Textarea id="au-challenge" {...register("challenge")} {...e("challenge")} /><FieldError id="au-challenge-err" message={errors.challenge?.message} /></div>
          <div><Label htmlFor="au-name">Your name</Label><Input id="au-name" autoComplete="name" {...register("name")} {...e("name")} /><FieldError id="au-name-err" message={errors.name?.message} /></div>
          <div><Label htmlFor="au-phone">Phone / WhatsApp</Label><Input id="au-phone" type="tel" autoComplete="tel" {...register("phone")} {...e("phone")} /><FieldError id="au-phone-err" message={errors.phone?.message} /></div>
          <div><Label htmlFor="au-email" optional>Email</Label><Input id="au-email" type="email" autoComplete="email" {...register("email")} {...e("email")} /><FieldError id="au-email-err" message={errors.email?.message} /></div>
        </div>
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label htmlFor="au-website">Website</label><input id="au-website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
        {res.error && <p role="alert" className="mt-6 text-[var(--danger)]">{res.error}</p>}
        <Button type="submit" size="lg" className="mt-10" disabled={isSubmitting} icon="arrow">{isSubmitting ? "Sending…" : "Request my audit"}</Button>
      </div>
    </form>
  );
}
