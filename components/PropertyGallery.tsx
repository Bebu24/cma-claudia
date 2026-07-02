"use client";

import { useState } from "react";
import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { listingImageUrl } from "@/sanity/image";
import { GableGlyph } from "./icons";

export function PropertyGallery({ images, title }: { images: SanityImageSource[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-[5px]">
        {current ? (
          <Image
            src={listingImageUrl(current, 1280, 720)}
            alt={title}
            fill
            sizes="(max-width:820px) 100vw, 780px"
            priority
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 card-img-gradient flex items-center justify-center">
            <GableGlyph className="w-[18%] text-[#3c5343] opacity-40" />
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-[8px] flex-wrap mt-[12px]">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Foto ${i + 1}`}
              aria-current={i === active}
              className={`relative w-[72px] h-[54px] rounded-[3px] overflow-hidden border-2 transition-colors ${
                i === active ? "border-pino" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={listingImageUrl(img, 160, 120)} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
