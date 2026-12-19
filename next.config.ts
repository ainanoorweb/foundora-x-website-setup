import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true builds a static copy for GitHub Pages (no server, so no /api routes;
 * forms fall back to a prefilled email). A normal build keeps the full app for Vercel.
 */
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = isStatic ? process.env.BASE_PATH ?? "" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStatic,
  },
  transpilePackages: ["three"],
  ...(isStatic && { output: "export", trailingSlash: true, basePath }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isStatic ? "true" : "false",
  },
};

export default nextConfig;
