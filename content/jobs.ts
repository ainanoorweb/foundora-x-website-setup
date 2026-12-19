import { z } from "zod";
import { jobSchema } from "@/lib/schemas";

/** OPEN ROLES. Leave empty to show "No open roles right now — send us your portfolio." */
export const jobs = z.array(jobSchema).parse([
  { id: "brand-designer", title: "[Sample role] Brand Designer", type: "Full-time", location: "On-site", summary: "[Placeholder] Design identities, packaging and stationery for new brands.", details: ["[Responsibility]", "[Requirement]", "[Requirement]"] },
  { id: "performance-marketer", title: "[Sample role] Performance Marketer", type: "Full-time", location: "Hybrid", summary: "[Placeholder] Run Meta, Google and TikTok campaigns for launch brands.", details: ["[Responsibility]", "[Requirement]"] },
]);
