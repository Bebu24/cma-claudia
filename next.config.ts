import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  serverExternalPackages: ["sanity", "@sanity/vision"],
};
export default nextConfig;
