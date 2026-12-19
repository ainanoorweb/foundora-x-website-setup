"use client";

import { useSearchParams } from "next/navigation";
import { PartnerApplication } from "@/components/sections/network/PartnerApplication";
import { partnerCategorySchema } from "@/lib/schemas";

export function JoinFromQuery() {
  const q = useSearchParams().get("category");
  const parsed = partnerCategorySchema.safeParse(q);
  return <PartnerApplication initialCategory={parsed.success ? parsed.data : undefined} />;
}
