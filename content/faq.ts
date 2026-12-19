import { z } from "zod";
import { faqSchema } from "@/lib/schemas";

/** FAQ: review and edit these answers before launch. */
export const faq = z.array(faqSchema).parse([
  { q: "I only have an idea (or just a budget). Can you still help?", a: "Yes. That is exactly what Track A is for. Start with the questionnaire; we recommend a niche and product based on your interests, budget and time, then build the business with you." },
  { q: "I already run a business. What does the audit cover?", a: "Sourcing, packaging, delivery, online presence, marketing and sales. We find the weakest stage and give you a written, prioritised action plan. You can fix it with us or on your own." },
  { q: "Who owns the brand?", a: "You do. The brand, the designs, the website and the social accounts are yours." },
  { q: "Are product, ad and courier costs included in your fees?", a: "No. Product costs, manufacturing, ad spend and courier charges are paid separately at actual cost, so you always see what you are paying for." },
  { q: "Can I contact manufacturers and suppliers directly?", a: "Partners in the Network work with founders through Foundora X. We coordinate specs, quality, pricing and timelines, which protects both sides." },
  { q: "Do you handle cash-on-delivery?", a: "Yes. We set up packing, courier booking, tracking, COD reconciliation and returns through courier partners in the Network." },
  { q: "How quickly can a brand launch?", a: "It depends on the product. Sourced products move faster than manufactured ones. You get a written timeline after the discovery call." },
]);
