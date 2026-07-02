"use client";

import dynamic from "next/dynamic";
import config from "@/sanity.config";

// Load the Studio client-only. It's a client app and doesn't survive Next's
// server-render pass (Sanity's compiled code needs the browser), so we skip SSR.
const NextStudio = dynamic(
  () => import("next-sanity/studio").then((m) => m.NextStudio),
  { ssr: false },
);

export function Studio() {
  return <NextStudio config={config} />;
}
