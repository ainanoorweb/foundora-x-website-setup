"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input, Label, FieldError } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { submitLead } from "@/lib/submit";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(10, "Please enter a valid phone number"),
  link: z.string().trim().url("Please paste a full link (https://…)"),
  website: z.string().max(0),
});
type V = z.infer<typeof schema>;

export function CareerApply({ role, id }: { role: string; id: string }) {
  const [res, setRes] = useState<{ ok?: boolean; error?: string }>({});
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema), defaultValues: { website: "" } });
  if (res.ok) return <SuccessCheck title="Application sent." body="Thank you. We read every application and reply if there's a fit." />;
  const p = `ca-${id}`;
  return (
    <form noValidate onSubmit={handleSubmit(async (v) => setRes(await submitLead({ type: "career", name: v.name, email: v.email, phone: v.phone, website: v.website, data: { role, link: v.link } })))} className="grid gap-4 sm:grid-cols-2">
      <div><Label htmlFor={`${p}-name`}>Name</Label><Input id={`${p}-name`} autoComplete="name" {...register("name")} aria-invalid={!!errors.name} aria-describedby={`${p}-name-err`} /><FieldError id={`${p}-name-err`} message={errors.name?.message} /></div>
      <div><Label htmlFor={`${p}-email`}>Email</Label><Input id={`${p}-email`} type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} aria-describedby={`${p}-email-err`} /><FieldError id={`${p}-email-err`} message={errors.email?.message} /></div>
      <div><Label htmlFor={`${p}-phone`}>Phone</Label><Input id={`${p}-phone`} type="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} aria-describedby={`${p}-phone-err`} /><FieldError id={`${p}-phone-err`} message={errors.phone?.message} /></div>
      <div><Label htmlFor={`${p}-link`}>Portfolio / CV link</Label><Input id={`${p}-link`} type="url" placeholder="https://" {...register("link")} aria-invalid={!!errors.link} aria-describedby={`${p}-link-err`} /><FieldError id={`${p}-link-err`} message={errors.link?.message} /></div>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label htmlFor={`${p}-website`}>Website</label><input id={`${p}-website`} tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      {res.error && <p role="alert" className="text-[14px] text-[var(--danger)] sm:col-span-2">{res.error}</p>}
      <div className="sm:col-span-2"><Button type="submit" disabled={isSubmitting} icon="arrow">{isSubmitting ? "Sending…" : "Apply"}</Button></div>
    </form>
  );
}
