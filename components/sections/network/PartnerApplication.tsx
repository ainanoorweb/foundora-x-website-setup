"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PartnerCategory } from "@/lib/schemas";
import { partnerCategories } from "@/content/partners";
import { Input, Label, FieldError, Select, Textarea } from "@/components/ui/Field";
import { Chip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { submitLead } from "@/lib/submit";
import { cn } from "@/lib/utils";

const STEPS = ["Category", "Business", "Capabilities", "Photos & contact", "Agreement"];
const NICHES = ["Clothing", "Activewear", "Leather goods", "Skincare", "Cosmetics", "Home décor", "Kitchenware", "Food", "Jewellery", "Tech accessories", "Kids", "Sports goods", "Mailer boxes", "Labels", "Pouches", "Nationwide delivery"];
const MAX_FILES = 5;
const MAX_MB = 5;

type Photo = { name: string; dataUrl: string };

async function downscale(file: File): Promise<Photo> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return { name: file.name.replace(/\.\w+$/, ".jpg"), dataUrl: c.toDataURL("image/jpeg", 0.82) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function PartnerApplication({ initialCategory }: { initialCategory?: PartnerCategory }) {
  const [step, setStep] = useState(initialCategory ? 1 : 0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const [f, setF] = useState({
    category: initialCategory ?? ("" as PartnerCategory | ""),
    business: "",
    city: "",
    ntn: "",
    years: "",
    capabilities: "",
    niches: [] as string[],
    moq: "",
    capacity: "",
    contactName: "",
    phone: "",
    email: "",
    agree: false,
    website: "",
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0 && !f.category) e.category = "Please choose a category";
    if (s === 1) {
      if (f.business.trim().length < 2) e.business = "Please enter your business name";
      if (f.city.trim().length < 2) e.city = "Please enter your city";
      if (!f.years) e.years = "Please choose years in business";
    }
    if (s === 2) {
      if (f.capabilities.trim().length < 5) e.capabilities = "Tell us briefly what you can do";
      if (!f.niches.length) e.niches = "Choose at least one niche";
    }
    if (s === 3) {
      if (f.contactName.trim().length < 2) e.contactName = "Please enter a contact name";
      if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number";
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email";
    }
    if (s === 4 && !f.agree) e.agree = "Please accept the terms and code of conduct";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const next = () => {
    if (!validate(step)) return;
    setDir(1);
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };
  const back = () => {
    setErrors({});
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  async function onFiles(list: FileList | null) {
    if (!list) return;
    const e: Record<string, string> = {};
    const files = [...list].slice(0, MAX_FILES - photos.length);
    const ok = files.filter((file) => {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { e.photos = "Only JPG, PNG or WebP images"; return false; }
      if (file.size > MAX_MB * 1024 * 1024) { e.photos = `Each image must be under ${MAX_MB} MB`; return false; }
      return true;
    });
    if (list.length + photos.length > MAX_FILES) e.photos = `Up to ${MAX_FILES} images`;
    setErrors(e);
    const processed = await Promise.all(ok.map(downscale));
    setPhotos((p) => [...p, ...processed].slice(0, MAX_FILES));
    if (fileRef.current) fileRef.current.value = "";
  }

  async function submit() {
    if (!validate(4)) return;
    setSending(true);
    setServerError(null);
    const res = await submitLead({
      type: "partner",
      name: f.contactName,
      email: f.email,
      phone: f.phone,
      website: f.website,
      message: f.capabilities,
      data: { category: f.category, business: f.business, city: f.city, ntn: f.ntn, years: f.years, niches: f.niches, moq: f.moq, capacity: f.capacity, photos },
    });
    setSending(false);
    if (res.ok) setDone(true);
    else setServerError(res.error ?? "Something went wrong.");
  }

  if (done)
    return (
      <SuccessCheck title="Application received." body="Thank you. Our Network team will review your details and contact you to arrange a visit and sample check." />
    );

  const pct = ((step + 1) / STEPS.length) * 100;

  return (
    <div>
      <div className="mb-10">
        <div className="mb-3 flex items-center justify-between">
          <p className="mono text-[var(--muted)]">Step {step + 1} of {STEPS.length} · {STEPS[step]}</p>
          <p className="mono text-[var(--muted)]">{Math.round(pct)}%</p>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-[var(--surface-2)]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Application progress">
          <motion.div className="h-full bg-[var(--accent-2)]" animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
        </div>
        <ol className="mt-4 hidden gap-2 md:flex">
          {STEPS.map((s, i) => (
            <li key={s} className={cn("mono flex-1 text-[10px]", i <= step ? "text-[var(--text)]" : "text-[var(--muted)] opacity-60")}>{s}</li>
          ))}
        </ol>
      </div>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < STEPS.length - 1) next();
          else submit();
        }}
      >
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[340px] space-y-6"
          >
            {step === 0 && (
              <fieldset>
                <legend className="type-3 mb-6">What kind of partner are you?</legend>
                <div className="grid gap-3 sm:grid-cols-2" role="radiogroup">
                  {(Object.keys(partnerCategories) as PartnerCategory[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={f.category === c}
                      onClick={() => set("category", c)}
                      className={cn("card flex min-h-24 flex-col items-start justify-center gap-1 p-5 text-left transition-colors", f.category === c && "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_10%,var(--surface))]")}
                    >
                      <span className="font-display text-[20px] font-semibold" style={{ color: partnerCategories[c].color }}>{partnerCategories[c].title}</span>
                      <span className="text-[14px] text-[var(--muted)]">{partnerCategories[c].blurb}</span>
                    </button>
                  ))}
                </div>
                <FieldError id="pa-category-err" message={errors.category} />
              </fieldset>
            )}

            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="pa-business">Business name</Label>
                  <Input id="pa-business" value={f.business} onChange={(e) => set("business", e.target.value)} aria-invalid={!!errors.business} aria-describedby="pa-business-err" />
                  <FieldError id="pa-business-err" message={errors.business} />
                </div>
                <div>
                  <Label htmlFor="pa-city">City</Label>
                  <Input id="pa-city" value={f.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} aria-describedby="pa-city-err" />
                  <FieldError id="pa-city-err" message={errors.city} />
                </div>
                <div>
                  <Label htmlFor="pa-ntn" optional>NTN</Label>
                  <Input id="pa-ntn" value={f.ntn} onChange={(e) => set("ntn", e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="pa-years">Years in business</Label>
                  <Select id="pa-years" value={f.years} onChange={(e) => set("years", e.target.value)} aria-invalid={!!errors.years} aria-describedby="pa-years-err">
                    <option value="">Select</option>
                    {["Less than 1", "1 – 3", "3 – 5", "5 – 10", "10+"].map((y) => <option key={y}>{y}</option>)}
                  </Select>
                  <FieldError id="pa-years-err" message={errors.years} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="pa-cap">Capabilities</Label>
                  <Textarea id="pa-cap" value={f.capabilities} onChange={(e) => set("capabilities", e.target.value)} placeholder="What you make, supply, print or deliver; machines; certifications" aria-invalid={!!errors.capabilities} aria-describedby="pa-cap-err" />
                  <FieldError id="pa-cap-err" message={errors.capabilities} />
                </div>
                <fieldset>
                  <legend className="mono mb-3 text-[11px] text-[var(--muted)]">Niches</legend>
                  <div className="flex flex-wrap gap-2">
                    {NICHES.map((n) => {
                      const on = f.niches.includes(n);
                      return <Chip key={n} active={on} onClick={() => set("niches", on ? f.niches.filter((x) => x !== n) : [...f.niches, n])} className="min-h-10 py-1.5 text-[13px]">{n}</Chip>;
                    })}
                  </div>
                  <FieldError id="pa-niches-err" message={errors.niches} />
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="pa-moq" optional>Minimum order quantity</Label>
                    <Input id="pa-moq" inputMode="numeric" value={f.moq} onChange={(e) => set("moq", e.target.value)} placeholder="e.g. 100 units" />
                  </div>
                  <div>
                    <Label htmlFor="pa-capacity" optional>Monthly capacity</Label>
                    <Input id="pa-capacity" value={f.capacity} onChange={(e) => set("capacity", e.target.value)} placeholder="e.g. 5,000 units / month" />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="mono mb-2 text-[11px] text-[var(--muted)]">Photos (optional · up to {MAX_FILES} images, {MAX_MB} MB each)</p>
                  <label htmlFor="pa-photos" className="card flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 border-dashed p-6 text-center hover:border-[var(--line-strong)]">
                    <Icon name="upload" className="h-6 w-6 text-[var(--accent-2)]" />
                    <span>Click to upload facility or product photos</span>
                    <span className="text-[13px] text-[var(--muted)]">JPG, PNG or WebP</span>
                  </label>
                  <input ref={fileRef} id="pa-photos" type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} disabled={photos.length >= MAX_FILES} />
                  <FieldError id="pa-photos-err" message={errors.photos} />
                  {photos.length > 0 && (
                    <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {photos.map((p, i) => (
                        <li key={i} className="relative aspect-square overflow-hidden rounded-xl">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.dataUrl} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
                          <button type="button" onClick={() => setPhotos((ps) => ps.filter((_, j) => j !== i))} className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white" aria-label={`Remove photo ${i + 1}`}><Icon name="close" className="h-4 w-4" /></button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="pa-contact">Contact person</Label>
                    <Input id="pa-contact" autoComplete="name" value={f.contactName} onChange={(e) => set("contactName", e.target.value)} aria-invalid={!!errors.contactName} aria-describedby="pa-contact-err" />
                    <FieldError id="pa-contact-err" message={errors.contactName} />
                  </div>
                  <div>
                    <Label htmlFor="pa-phone">Phone / WhatsApp</Label>
                    <Input id="pa-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby="pa-phone-err" />
                    <FieldError id="pa-phone-err" message={errors.phone} />
                  </div>
                  <div>
                    <Label htmlFor="pa-email" optional>Email</Label>
                    <Input id="pa-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby="pa-email-err" />
                    <FieldError id="pa-email-err" message={errors.email} />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="card p-6" data-lenis-prevent>
                  <h3 className="type-3">Code of conduct</h3>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    {[
                      ["Quality", "Deliver to the approved sample, every time."],
                      ["Honesty", "Quote real prices, MOQs and lead times; flag problems early."],
                      ["Non-circumvention", "Founders introduced by Foundora X are served through Foundora X."],
                      ["Confidentiality", "Founders' designs, briefs and data stay private."],
                    ].map(([t, b]) => (
                      <li key={t} className="flex gap-3"><Icon name="shield" className="mt-0.5 h-4 w-4 text-[var(--accent-2)]" /><span><strong>{t}.</strong> <span className="text-[var(--muted)]">{b}</span></span></li>
                    ))}
                  </ul>
                </div>
                <label className="flex min-h-12 cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} className="mt-1 h-5 w-5" aria-invalid={!!errors.agree} aria-describedby="pa-agree-err" />
                  <span>I agree to the <a href="/terms" className="underline" target="_blank">terms</a> and the code of conduct above.</span>
                </label>
                <FieldError id="pa-agree-err" message={errors.agree} />
                {serverError && <p role="alert" className="rounded-2xl border border-[var(--danger)] p-4 text-[14px] text-[var(--danger)]">{serverError}</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="pa-website">Website</label>
          <input id="pa-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
        </div>

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-6">
          <Button type="button" variant="secondary" onClick={back} disabled={step === 0}>Back</Button>
          {step < STEPS.length - 1 ? (
            <Button type="submit" icon="arrow">Continue</Button>
          ) : (
            <Button type="submit" icon="check" disabled={sending}>{sending ? "Submitting…" : "Submit application"}</Button>
          )}
        </div>
      </form>
    </div>
  );
}
