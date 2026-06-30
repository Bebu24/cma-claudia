import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Sanity Studio pulls `swr`, whose server build breaks the RSC bundler.
  // Externalizing these keeps the Studio out of the server bundle.
  serverExternalPackages: ["sanity", "@sanity/vision"],
};

export default nextConfig;
