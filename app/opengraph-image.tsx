import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogMarkup } from "@/lib/og";

export const dynamic = "force-static";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(ogMarkup("Every great brand starts as a spark.", site.tagline), size);
}
