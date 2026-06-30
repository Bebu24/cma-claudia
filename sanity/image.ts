import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

const builder = createImageUrlBuilder(client);

// Returns a cropped, auto-format CDN URL at the requested size.
export function listingImageUrl(source: SanityImageSource, w: number, h: number): string {
  return builder.image(source).width(w).height(h).fit("crop").auto("format").url();
}
