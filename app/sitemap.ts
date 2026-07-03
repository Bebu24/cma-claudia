export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/data";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllSlugs();
  return [
    { url: site.url, lastModified: new Date() },
    ...slugs.map((slug) => ({
      url: `${site.url}/propiedad/${slug}`,
      lastModified: new Date(),
    })),
  ];
}
