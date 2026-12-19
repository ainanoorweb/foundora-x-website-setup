import { z } from "zod";
import { brandSchema } from "@/lib/schemas";

/** Brands built (track A) or helped (track B). Only add brands with permission. All PLACEHOLDERS. */
export const brands = z.array(brandSchema).parse([
  { name: "[Brand one]", logo: null, niche: "Clothing", story: "[One-line story of how we built this brand.]", link: null, track: "A", placeholder: true },
  { name: "[Brand two]", logo: null, niche: "Skincare", story: "[One-line story.]", link: null, track: "A", placeholder: true },
  { name: "[Brand three]", logo: null, niche: "Home décor", story: "[One-line story.]", link: null, track: "B", placeholder: true },
  { name: "[Brand four]", logo: null, niche: "Food", story: "[One-line story.]", link: null, track: "B", placeholder: true },
  { name: "[Brand five]", logo: null, niche: "Leather goods", story: "[One-line story.]", link: null, track: "A", placeholder: true },
  { name: "[Brand six]", logo: null, niche: "Tech accessories", story: "[One-line story.]", link: null, track: "A", placeholder: true },
]);
