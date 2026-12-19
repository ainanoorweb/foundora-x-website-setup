import { z } from "zod";

/* ------------------------------------------------------------------ */
/* Content schemas: every file in /content is validated against these. */
/* ------------------------------------------------------------------ */

export const statSchema = z.object({
  value: z.number().nullable(),
  suffix: z.string().default(""),
  label: z.string(),
  placeholder: z.boolean().default(false),
});

export const siteSchema = z.object({
  name: z.string(),
  legalName: z.string(),
  tagline: z.string(),
  description: z.string(),
  logo: z.object({ svg: z.string().nullable(), png: z.string().nullable() }),
  phone: z.string(),
  whatsapp: z.object({ number: z.string(), message: z.string() }),
  email: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    region: z.string(),
    postalCode: z.string(),
    country: z.string(),
  }),
  mapEmbedUrl: z.string().nullable(),
  mapLink: z.string().nullable(),
  officeHours: z.array(z.object({ days: z.string(), hours: z.string() })),
  socials: z.array(z.object({ label: z.string(), href: z.string() })),
  foundingYear: z.number().nullable(),
  stats: z.array(statSchema),
  replyPromise: z.string(),
  budgetRanges: z.array(z.string()),
  costNote: z.string(),
  deliveryCities: z.array(
    z.object({ name: z.string(), lon: z.number(), lat: z.number(), hub: z.boolean().default(false) }),
  ),
  vettingSteps: z.array(z.object({ title: z.string(), body: z.string() })),
  partnerBenefits: z.array(z.object({ title: z.string(), body: z.string() })),
  story: z.array(z.object({ year: z.string(), title: z.string(), body: z.string(), placeholder: z.boolean().default(false) })),
  mission: z.string(),
  vision: z.string(),
  values: z.array(z.object({ title: z.string(), body: z.string() })),
  officePhotos: z.array(z.object({ src: z.string().nullable(), alt: z.string() })),
  perks: z.array(z.string()),
  salesSample: z.object({
    placeholder: z.boolean(),
    weeklyPlan: z.array(z.string()),
    report: z.array(z.object({ label: z.string(), value: z.string() })),
    funnel: z.array(z.object({ label: z.string(), value: z.string() })),
  }),
  thoughtChips: z.array(z.string()),
  placeholder: z.boolean().default(false),
});

export const pillarSchema = z.enum(["build", "brand", "grow", "run"]);

export const serviceSchema = z.object({
  slug: z.string(),
  title: z.string(),
  pillar: pillarSchema,
  icon: z.string(),
  oneLiner: z.string(),
  description: z.string(),
  deliverables: z.array(z.string()),
  process: z.array(z.object({ title: z.string(), body: z.string() })),
  timeline: z.string(),
  bestFor: z.array(z.string()),
  headlineResult: z.string().nullable(),
  portfolioCategories: z.array(z.string()).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })),
});

export const packageSchema = z.object({
  id: z.string(),
  name: z.string(),
  forWho: z.string(),
  includes: z.array(z.string()),
  pricingModel: z.string(),
  startingPrice: z.string().nullable(),
  featured: z.boolean().default(false),
});

export const partnerCategorySchema = z.enum(["manufacturer", "supplier", "packaging", "courier"]);

export const partnerSchema = z.object({
  id: z.string(),
  category: partnerCategorySchema,
  name: z.string(),
  public: z.boolean(),
  niches: z.array(z.string()),
  city: z.string(),
  capabilities: z.array(z.string()),
  moq: z.number().nullable(),
  verified: z.boolean(),
  since: z.number().nullable(),
  logo: z.string().nullable(),
  photos: z.array(z.string()),
  courier: z
    .object({
      coverage: z.array(z.string()),
      codCycle: z.string().nullable(),
      sameDay: z.boolean().nullable(),
      overnight: z.boolean().nullable(),
      returns: z.boolean().nullable(),
    })
    .optional(),
  placeholder: z.boolean().default(false),
});

export const brandSchema = z.object({
  name: z.string(),
  logo: z.string().nullable(),
  niche: z.string(),
  story: z.string(),
  link: z.string().nullable(),
  track: z.enum(["A", "B"]),
  placeholder: z.boolean().default(false),
});

export const portfolioCategorySchema = z.enum([
  "branding",
  "stationery",
  "graphic-design",
  "websites",
  "seo",
  "marketing",
  "video",
  "packaging",
  "social",
]);

export const metricSchema = z.object({
  label: z.string(),
  before: z.number().nullable(),
  after: z.number().nullable(),
  unit: z.string().default(""),
  period: z.string(),
});

export const portfolioSchema = z.object({
  slug: z.string(),
  title: z.string(),
  client: z.string(),
  category: portfolioCategorySchema,
  services: z.array(z.string()),
  cover: z.string().nullable(),
  gallery: z.array(z.string()),
  videoUrl: z.string().nullable(),
  metrics: z.array(metricSchema),
  series: z.array(z.number()).default([]),
  tools: z.array(z.string()),
  year: z.number(),
  featured: z.boolean(),
  caseStudy: z.string().nullable(),
  placeholder: z.boolean().default(false),
});

export const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  group: z.enum(["founders", "leadership", "team"]),
  photo: z.string().nullable(),
  quote: z.string(),
  funFact: z.string().default(""),
  bio: z.string(),
  socials: z.array(z.object({ label: z.string(), href: z.string() })),
  order: z.number(),
  placeholder: z.boolean().default(false),
});

export const testimonialSchema = z.object({
  name: z.string(),
  role: z.string(),
  quote: z.string(),
  videoUrl: z.string().nullable(),
  poster: z.string().nullable(),
  placeholder: z.boolean().default(false),
});

export const faqSchema = z.object({ q: z.string(), a: z.string() });

export const jobSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.string(),
  location: z.string(),
  summary: z.string(),
  details: z.array(z.string()),
});

export const questionnaireOptionSchema = z.object({ value: z.string(), label: z.string() });

export const nicheRuleSchema = z.object({
  niche: z.string(),
  why: z.string(),
  /** Each answer that matches adds `weight` points. */
  match: z.array(z.object({ question: z.string(), values: z.array(z.string()), weight: z.number() })),
});

export const leadSchema = z.object({
  type: z.enum(["contact", "start", "audit", "partner", "career", "quote", "newsletter"]),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").or(z.literal("")).optional(),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(5000).optional(),
  data: z.record(z.string(), z.unknown()).optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type Site = z.infer<typeof siteSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Pillar = z.infer<typeof pillarSchema>;
export type Package = z.infer<typeof packageSchema>;
export type Partner = z.infer<typeof partnerSchema>;
export type PartnerCategory = z.infer<typeof partnerCategorySchema>;
export type Brand = z.infer<typeof brandSchema>;
export type PortfolioItem = z.infer<typeof portfolioSchema>;
export type PortfolioCategory = z.infer<typeof portfolioCategorySchema>;
export type Metric = z.infer<typeof metricSchema>;
export type TeamMember = z.infer<typeof teamSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Job = z.infer<typeof jobSchema>;
export type NicheRule = z.infer<typeof nicheRuleSchema>;
export type Lead = z.infer<typeof leadSchema>;
