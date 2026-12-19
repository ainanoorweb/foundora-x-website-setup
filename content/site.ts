import { siteSchema } from "@/lib/schemas";

/**
 * SITE CONTENT
 * Edit everything here. Anything marked `placeholder: true` is shown on the site
 * as a clearly labelled placeholder and listed in the dev placeholder banner.
 * NEVER put invented numbers here: leave `value: null` until you can honestly claim it.
 */
export const site = siteSchema.parse({
  name: "Foundora X",
  legalName: "Foundora X",
  tagline: "From idea to doorstep",
  description:
    "Foundora X is a Pakistan-based business-building company. We launch new brands and fix existing businesses end to end: niche, product, packaging, brand, website, marketing, sales and delivery.",
  logo: { svg: null, png: null }, // e.g. "/images/logo.svg" to override the generated wordmark
  phone: "+92 300 0000000", // placeholder
  whatsapp: {
    number: "923000000000", // placeholder, international format without "+"
    message: "Hi Foundora X! I'd like to talk about building my brand.",
  },
  email: "hello@foundorax.com", // placeholder
  address: {
    street: "[Office address line]",
    city: "[City]",
    region: "[Province]",
    postalCode: "[Postal code]",
    country: "Pakistan",
  },
  mapEmbedUrl: null, // e.g. "https://www.google.com/maps/embed?pb=..."
  mapLink: null, // e.g. "https://maps.app.goo.gl/..."
  officeHours: [
    { days: "Monday – Saturday", hours: "[10:00 – 19:00]" },
    { days: "Sunday", hours: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "TikTok", href: "#" },
  ],
  foundingYear: null,
  stats: [
    { value: null, suffix: "+", label: "brands launched", placeholder: true },
    { value: null, suffix: "+", label: "partners in the Network", placeholder: true },
    { value: null, suffix: "", label: "cities delivered", placeholder: true },
  ],
  replyPromise: "We'll reply within one working day.",
  budgetRanges: [
    "Under PKR 250,000",
    "PKR 250,000 – 500,000",
    "PKR 500,000 – 1,000,000",
    "PKR 1,000,000 – 2,500,000",
    "Above PKR 2,500,000",
    "Not sure yet",
  ],
  costNote:
    "Product costs, manufacturing, ad spend and courier charges are paid separately at actual cost.",
  deliveryCities: [
    { name: "Lahore", lon: 74.35, lat: 31.55, hub: true },
    { name: "Karachi", lon: 67.01, lat: 24.86 },
    { name: "Islamabad", lon: 73.05, lat: 33.68 },
    { name: "Faisalabad", lon: 73.08, lat: 31.42 },
    { name: "Multan", lon: 71.47, lat: 30.2 },
    { name: "Peshawar", lon: 71.58, lat: 34.01 },
    { name: "Quetta", lon: 67.0, lat: 30.18 },
    { name: "Hyderabad", lon: 68.37, lat: 25.4 },
    { name: "Sialkot", lon: 74.53, lat: 32.49 },
  ],
  vettingSteps: [
    { title: "Visit", body: "We visit the facility or shop in person and meet the owner." },
    { title: "Samples", body: "We order and inspect samples for quality and consistency." },
    { title: "Pricing", body: "We confirm transparent pricing, MOQs and lead times in writing." },
    { title: "References", body: "We speak to existing clients about reliability and honesty." },
    { title: "Scorecard", body: "Every order is scored on quality, timeliness and communication." },
  ],
  partnerBenefits: [
    { title: "Steady, pre-qualified orders", body: "Founders arrive with briefs, budgets and approved samples." },
    { title: "One coordinator", body: "A single Foundora X contact handles specs, revisions and scheduling." },
    { title: "Timely payments", body: "Clear payment terms agreed upfront and honoured." },
  ],
  story: [
    { year: "[Year]", title: "[The spark]", body: "[How and why Foundora X started.]", placeholder: true },
    { year: "[Year]", title: "[First brand launched]", body: "[Milestone description.]", placeholder: true },
    { year: "[Year]", title: "[The Network grows]", body: "[Milestone description.]", placeholder: true },
    { year: "[Year]", title: "[Today]", body: "[Where we are now.]", placeholder: true },
  ],
  mission:
    "[Mission placeholder] Make building a real, profitable brand in Pakistan simple, honest and possible for anyone with an idea.",
  vision:
    "[Vision placeholder] A Pakistan where every good idea has the network and the team to reach the customer's doorstep.",
  values: [
    { title: "Transparency", body: "Actual costs, honest timelines, no hidden margins." },
    { title: "Craft", body: "Details matter, from stitching to search rankings." },
    { title: "Partnership", body: "We win when founders and partners win." },
    { title: "Accountability", body: "We own outcomes and report on them every month." },
    { title: "Speed", body: "Momentum is a feature. We move fast without cutting corners." },
  ],
  officePhotos: [
    { src: null, alt: "[Office photo 1]" },
    { src: null, alt: "[Office photo 2]" },
    { src: null, alt: "[Office photo 3]" },
    { src: null, alt: "[Office photo 4]" },
  ],
  perks: [
    "[Perk] Real ownership of real brands",
    "[Perk] Learning budget",
    "[Perk] Flexible hours",
    "[Perk] Health cover",
  ],
  salesSample: {
    placeholder: true,
    weeklyPlan: [
      "Mon: product reel + story poll",
      "Wed: customer unboxing carousel",
      "Fri: offer post + WhatsApp broadcast",
      "Sun: behind-the-scenes story",
    ],
    report: [
      { label: "Reach", value: "[__]" },
      { label: "Leads", value: "[__]" },
      { label: "Orders", value: "[__]" },
      { label: "Cost per lead", value: "PKR [__]" },
    ],
    funnel: [
      { label: "Reach", value: "[__]" },
      { label: "Leads", value: "[__]" },
      { label: "Orders", value: "[__]" },
    ],
  },
  thoughtChips: ["Clothing?", "Skincare?", "Home décor?", "Food?", "Jewellery?", "Fitness?", "Kids?", "Tech accessories?"],
  placeholder: true,
});

export const whatsappHref = (message = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
