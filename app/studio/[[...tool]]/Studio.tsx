"use client";

import dynamic from "next/dynamic";
import config from "@/sanity.config";

// Sanity Studio needs the browser, so it is not server-rendered.
const NextStudio = dynamic(
  () => import("next-sanity/studio").then((m) => m.NextStudio),
  { ssr: false },
);

export function Studio() {
  return <NextStudio config={config} />;
}
