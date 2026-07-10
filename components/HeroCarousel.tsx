"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { listingImageUrl } from "@/sanity/image";
import { GableGlyph } from "./icons";

// Cycles through the featured property's photos inside the hero gable.
// One photo (or none) renders statically; two or more auto-advance.
export function HeroCarousel({ images, title }: { images: SanityImageSource[]; title: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setActive((v) => (v + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);

  if (images.length === 0) {
    return (
      <div className="absolute inset-0 flex items-end justify-center p-[26px]">
        <GableGlyph className="w-[46%] text-crema opacity-50" />
      </div>
    );
  }

  return (
    <>
      {images.map((img, i) => (
        <Image
          key={i}
          src={listingImageUrl(img, 720, 800)}
          alt={i === 0 ? title : ""}
          fill
          sizes="(max-width:768px) 100vw, 420px"
          priority={i === 0}
          className={`object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {images.length > 1 && (
        <div className="absolute bottom-[14px] left-0 right-0 flex justify-center gap-[7px] z-10">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Foto ${i + 1}`}
              aria-current={i === active}
              className={`w-[8px] h-[8px] rounded-full transition-colors ${
                i === active ? "bg-crema" : "bg-crema/40 hover:bg-crema/70"
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
