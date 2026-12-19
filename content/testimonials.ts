import { z } from "zod";
import { testimonialSchema } from "@/lib/schemas";

/**
 * TESTIMONIALS: only real ones, with permission. The home-page section is HIDDEN while this list is empty.
 * Example entry:
 * { name: "Client name", role: "Founder, Brand", quote: "…", videoUrl: null, poster: null }
 */
export const testimonials = z.array(testimonialSchema).parse([]);
