"use client";

import { useState } from "react";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { services } from "@/content/services";
import { packages } from "@/content/packages";
import { partners, partnerDisplayName } from "@/content/partners";
import { site } from "@/content/site";
import { Input, Label, FieldError, Select, Textarea } from "@/components/ui/Field";
import { Chip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { Icon } from "@/components/ui/Icon";
import { submitLead } from "@/lib/submit";

export const IAM = [
  { value: "founder", label: "New founder" },
  { value: "business", label: "Existing business" },
  { value: "partner", label: "Partner" },
  { value: "job", label: "Job seeker" },
] as const;

const schema = z
  .object({
    iam: z.enum(["founder", "business", "partner", "job"]),
    services: z.array(z.string()),
    budget: z.string(),
    name: z.string().trim().min(2, "Please enter your name"),
    phone: z.string().trim().max(40),
    email: z.string().trim().email("Please enter a valid email").or(z.literal("")),
    preferred: z.enum(["whatsapp", "call", "email"]),
    message: z.string().trim().max(5000),
    website: z.string().max(0),
  })
  .superRefine((v, ctx) => {
    if (v.preferred === "email" && !v.email) ctx.addIssue({ code: "custom", path: ["email"], message: "Email is needed if you prefer email" });
    if (v.preferred !== "email" && v.phone.replace(/\D/g, "").length < 10) ctx.addIssue({ code: "custom", path: ["phone"], message: "Please enter a valid phone / WhatsApp number" });
  });

type Values = z.infer<typeof schema>;

export function ContactForm({
  defaultServices = [],
  defaultPackages = [],
  partnerId,
  defaultIam = "founder",
  type = "contact",
  compact = false,
}: {
  defaultServices?: string[];
  defaultPackages?: string[];
  partnerId?: string | null;
  defaultIam?: Values["iam"];
  type?: "contact" | "quote";
  compact?: boolean;
}) {
  const [status, setStatus] = useState<{ ok?: boolean; error?: string }>({});
  const partner = partnerId ? partners.find((p) => p.id === partnerId) : undefined;
  const pkgs = defaultPackages.map((id) => packages.find((p) => p.id === id)?.name).filter(Boolean) as string[];
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { iam: defaultIam, services: defaultServices, budget: "", name: "", phone: "", email: "", preferred: "whatsapp", message: "", website: "" },
  });
  const preferred = useWatch({ control, name: "preferred" });

  const onSubmit = async (v: Values) => {
    setStatus({});
    const res = await submitLead({
      type,
      name: v.name,
      email: v.email,
      phone: v.phone,
      message: v.message,
      website: v.website,
      data: { iam: v.iam, services: v.services, budget: v.budget, preferred: v.preferred, packages: defaultPackages, partnerId: partnerId ?? undefined },
    });
    setStatus(res);
  };

  if (status.ok)
    return (
      <SuccessCheck title="Message received." body={site.replyPromise} />
    );

  const err = (k: keyof Values) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `cf-${k}-err` } : {});

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {(partner || pkgs.length > 0) && (
        <div className="rounded-2xl border border-[color-mix(in_oklab,var(--accent-2)_40%,transparent)] bg-[color-mix(in_oklab,var(--accent-2)_6%,transparent)] p-4 text-[14px]">
          {partner && <p><Icon name="link" className="mr-2 inline h-4 w-4" />Partner request: <strong>{partnerDisplayName(partner)}</strong> ({partner.id})</p>}
          {pkgs.length > 0 && <p className="mt-1"><Icon name="layers" className="mr-2 inline h-4 w-4" />Selected: <strong>{pkgs.join(", ")}</strong></p>}
        </div>
      )}

      {!compact && (
        <fieldset>
          <legend className="mono mb-3 text-[11px] text-[var(--muted)]">I am</legend>
          <Controller
            control={control}
            name="iam"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {IAM.map((o) => (
                  <Chip key={o.value} role="radio" aria-checked={field.value === o.value} active={field.value === o.value} onClick={() => field.onChange(o.value)}>{o.label}</Chip>
                ))}
              </div>
            )}
          />
        </fieldset>
      )}

      <fieldset>
        <legend className="mono mb-3 text-[11px] text-[var(--muted)]">Services interested in <span className="normal-case tracking-normal opacity-70">(optional)</span></legend>
        <Controller
          control={control}
          name="services"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {services.map((s) => {
                const on = field.value.includes(s.slug);
                return (
                  <Chip key={s.slug} active={on} onClick={() => field.onChange(on ? field.value.filter((x) => x !== s.slug) : [...field.value, s.slug])} className="min-h-10 py-1.5 text-[13px]">
                    {on && <Icon name="check" className="h-3.5 w-3.5" />}
                    {s.title}
                  </Chip>
                );
              })}
            </div>
          )}
        />
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="cf-budget" optional>Budget range</Label>
          <Select id="cf-budget" {...register("budget")}>
            <option value="">Select a range</option>
            {site.budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="cf-name">Name</Label>
          <Input id="cf-name" autoComplete="name" {...register("name")} {...err("name")} />
          <FieldError id="cf-name-err" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="cf-phone" optional={preferred === "email"}>Phone / WhatsApp</Label>
          <Input id="cf-phone" type="tel" autoComplete="tel" placeholder="+92 3xx xxxxxxx" {...register("phone")} {...err("phone")} />
          <FieldError id="cf-phone-err" message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor="cf-email" optional={preferred !== "email"}>Email</Label>
          <Input id="cf-email" type="email" autoComplete="email" {...register("email")} {...err("email")} />
          <FieldError id="cf-email-err" message={errors.email?.message} />
        </div>
      </div>

      <fieldset>
        <legend className="mono mb-3 text-[11px] text-[var(--muted)]">Preferred contact</legend>
        <Controller
          control={control}
          name="preferred"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2" role="radiogroup">
              {(["whatsapp", "call", "email"] as const).map((m) => (
                <Chip key={m} role="radio" aria-checked={field.value === m} active={field.value === m} onClick={() => field.onChange(m)}>
                  <Icon name={m === "call" ? "phone" : m === "email" ? "mail" : "whatsapp"} className="h-4 w-4" />
                  {m === "whatsapp" ? "WhatsApp" : m === "call" ? "Call" : "Email"}
                </Chip>
              ))}
            </div>
          )}
        />
      </fieldset>

      <div>
        <Label htmlFor="cf-message" optional>Message</Label>
        <Textarea id="cf-message" placeholder="Tell us about your idea or business" {...register("message")} />
      </div>

      {/* Honeypot (hidden from people, visible to bots) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status.error && <p role="alert" className="rounded-2xl border border-[var(--danger)] p-4 text-[14px] text-[var(--danger)]">{status.error}</p>}

      <Button type="submit" size="lg" disabled={isSubmitting} icon="arrow">
        {isSubmitting ? "Sending…" : type === "quote" ? "Request a quote" : "Send message"}
      </Button>
    </form>
  );
}
