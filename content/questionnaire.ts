import { z } from "zod";
import { nicheRuleSchema } from "@/lib/schemas";
import { site } from "./site";

/**
 * START YOUR BRAND questionnaire (/start) and the home-page teaser.
 * Suggestions use the transparent points system below: every rule that matches an answer adds its weight.
 * No AI is involved, and the site says so.
 */
export type Question =
  | { id: string; type: "text"; title: string; help?: string; placeholder: string; required?: boolean }
  | { id: string; type: "single" | "multi"; title: string; help?: string; options: { value: string; label: string }[]; required?: boolean }
  | { id: string; type: "contact"; title: string; help?: string };

export const questions: Question[] = [
  { id: "name", type: "text", title: "First, what should we call you?", placeholder: "Your name", required: true },
  { id: "city", type: "text", title: "Which city are you in?", placeholder: "e.g. Lahore", required: true },
  {
    id: "interests",
    type: "multi",
    title: "What excites you?",
    help: "Pick as many as you like.",
    options: [
      { value: "clothing", label: "Clothing & fashion" },
      { value: "skincare", label: "Skincare & beauty" },
      { value: "home", label: "Home décor" },
      { value: "food", label: "Food & snacks" },
      { value: "jewellery", label: "Jewellery & accessories" },
      { value: "fitness", label: "Fitness & wellness" },
      { value: "kids", label: "Kids & baby" },
      { value: "tech", label: "Tech accessories" },
      { value: "unsure", label: "Not sure yet" },
    ],
    required: true,
  },
  {
    id: "sell",
    type: "single",
    title: "What do you want to sell?",
    options: [
      { value: "physical", label: "Physical products" },
      { value: "services", label: "Services" },
      { value: "unsure", label: "Not sure" },
    ],
    required: true,
  },
  {
    id: "make",
    type: "single",
    title: "Source ready-made, or manufacture your own design?",
    options: [
      { value: "source", label: "Source ready-made" },
      { value: "manufacture", label: "Manufacture my own design" },
      { value: "unsure", label: "Help me decide" },
    ],
    required: true,
  },
  {
    id: "budget",
    type: "single",
    title: "What is your starting budget?",
    help: "Including stock. Ad spend and courier charges are separate.",
    options: site.budgetRanges.map((b, i) => ({ value: `b${i}`, label: b })),
    required: true,
  },
  {
    id: "timeline",
    type: "single",
    title: "When would you like to launch?",
    options: [
      { value: "asap", label: "As soon as possible" },
      { value: "3m", label: "Within 3 months" },
      { value: "6m", label: "Within 6 months" },
      { value: "exploring", label: "Just exploring" },
    ],
    required: true,
  },
  {
    id: "assets",
    type: "multi",
    title: "What do you already have?",
    options: [
      { value: "following", label: "A social following" },
      { value: "design", label: "Design skills" },
      { value: "shop", label: "Shop space" },
      { value: "none", label: "None yet" },
    ],
    required: true,
  },
  {
    id: "where",
    type: "single",
    title: "Where do you want to sell?",
    options: [
      { value: "online", label: "Online" },
      { value: "shop", label: "In a shop" },
      { value: "both", label: "Both" },
    ],
    required: true,
  },
  {
    id: "time",
    type: "single",
    title: "How much time can you give each week?",
    options: [
      { value: "lt5", label: "Less than 5 hours" },
      { value: "5-15", label: "5 – 15 hours" },
      { value: "15-30", label: "15 – 30 hours" },
      { value: "full", label: "Full-time" },
    ],
    required: true,
  },
  { id: "contact", type: "contact", title: "How should we reach you?", help: "We'll use this only to book your discovery call." },
];

/** Low budget = first two ranges. */
const LOW = ["b0", "b1"];
const MID = ["b2", "b3"];
const HIGH = ["b3", "b4"];

export const nicheRules = z.array(nicheRuleSchema).parse([
  { niche: "Clothing & modest fashion", why: "Strong local manufacturing in the Network and repeat purchase behaviour.", match: [
      { question: "interests", values: ["clothing"], weight: 5 }, { question: "make", values: ["manufacture"], weight: 2 }, { question: "budget", values: MID, weight: 1 }, { question: "assets", values: ["design", "following"], weight: 1 } ] },
  { niche: "Skincare & self-care", why: "High margins and strong social-media demand; needs careful formulation partners.", match: [
      { question: "interests", values: ["skincare"], weight: 5 }, { question: "budget", values: HIGH, weight: 1 }, { question: "assets", values: ["following"], weight: 2 } ] },
  { niche: "Home décor & lifestyle", why: "Giftable, photogenic products with flexible sourcing options.", match: [
      { question: "interests", values: ["home"], weight: 5 }, { question: "make", values: ["source"], weight: 1 }, { question: "where", values: ["online", "both"], weight: 1 } ] },
  { niche: "Packaged snacks & treats", why: "Everyday demand and gifting seasons; packaging makes the brand.", match: [
      { question: "interests", values: ["food"], weight: 5 }, { question: "where", values: ["shop", "both"], weight: 1 } ] },
  { niche: "Jewellery & accessories", why: "Low shipping weight, high perceived value and easy online selling.", match: [
      { question: "interests", values: ["jewellery"], weight: 5 }, { question: "budget", values: LOW, weight: 2 }, { question: "where", values: ["online"], weight: 1 } ] },
  { niche: "Fitness & activewear", why: "Sialkot and Faisalabad manufacturing plus a growing fitness audience.", match: [
      { question: "interests", values: ["fitness"], weight: 5 }, { question: "make", values: ["manufacture"], weight: 1 } ] },
  { niche: "Kids & baby essentials", why: "Parents are loyal buyers when quality and trust are clear.", match: [
      { question: "interests", values: ["kids"], weight: 5 }, { question: "time", values: ["15-30", "full"], weight: 1 } ] },
  { niche: "Tech & phone accessories", why: "Fast sourcing from suppliers and quick product testing.", match: [
      { question: "interests", values: ["tech"], weight: 5 }, { question: "make", values: ["source"], weight: 2 }, { question: "budget", values: LOW, weight: 1 } ] },
  { niche: "Curated gift boxes", why: "A flexible starting point when you are not sure yet: low risk, uses existing suppliers.", match: [
      { question: "interests", values: ["unsure"], weight: 4 }, { question: "make", values: ["source", "unsure"], weight: 1 }, { question: "budget", values: LOW, weight: 1 } ] },
]);

/** Package recommendation rules (first match wins). */
export const packageRules: { when: { question: string; values: string[] }[]; packageId: string }[] = [
  { when: [{ question: "sell", values: ["unsure"] }], packageId: "brand-discovery" },
  { when: [{ question: "interests", values: ["unsure"] }], packageId: "brand-discovery" },
  { when: [{ question: "timeline", values: ["exploring"] }], packageId: "brand-discovery" },
  { when: [], packageId: "launch-kit" },
];

/** Home-page 3-question teaser. */
export const teaser = {
  interest: [
    { value: "clothing", label: "Fashion" },
    { value: "skincare", label: "Beauty" },
    { value: "home", label: "Home" },
    { value: "food", label: "Food" },
    { value: "tech", label: "Tech" },
    { value: "unsure", label: "Not sure" },
  ],
  budget: [
    { value: "b0", label: "Starter" },
    { value: "b2", label: "Mid" },
    { value: "b4", label: "Large" },
  ],
  where: [
    { value: "online", label: "Online" },
    { value: "shop", label: "Offline" },
    { value: "both", label: "Both" },
  ],
};

export type Answers = Record<string, string | string[] | undefined>;

export function scoreNiches(answers: Answers, limit = 3) {
  const scored = nicheRules.map((rule) => {
    let score = 0;
    for (const m of rule.match) {
      const a = answers[m.question];
      const vals = Array.isArray(a) ? a : a ? [a] : [];
      if (vals.some((v) => m.values.includes(v))) score += m.weight;
    }
    return { ...rule, score };
  });
  const sorted = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  const fallback = scored.find((s) => s.niche.startsWith("Curated"));
  if (sorted.length === 0 && fallback) return [fallback];
  return sorted.slice(0, limit);
}

export function recommendPackage(answers: Answers) {
  for (const r of packageRules) {
    const ok = r.when.every((w) => {
      const a = answers[w.question];
      const vals = Array.isArray(a) ? a : a ? [a] : [];
      return vals.some((v) => w.values.includes(v));
    });
    if (ok) return r.packageId;
  }
  return "launch-kit";
}
