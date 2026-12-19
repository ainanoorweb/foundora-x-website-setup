export function cn(...classes: unknown[]) {
  return classes.filter((c) => typeof c === "string" && c).join(" ");
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://foundorax.com").replace(/\/$/, "");

export const pad = (n: number, len = 2) => String(n).padStart(len, "0");

export const formatNumber = (n: number) => new Intl.NumberFormat("en-PK").format(n);

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
