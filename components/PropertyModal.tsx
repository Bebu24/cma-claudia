"use client";

import { useState } from "react";
import Image from "next/image";
import type { Property } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { listingImageUrl } from "@/sanity/image";
import { waLink, propertyMessage } from "@/lib/whatsapp";
import { GableGlyph } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";

function specPairs(p: Property): [string, string][] {
  if (p.type === "Terreno") {
    return [
      ["Terreno", `${p.lotM2} m²`],
      ["Operación", p.operation],
      ["Tipo", p.type],
      ["Estado", p.status],
    ];
  }
  return [
    ["Recámaras", String(p.bedrooms)],
    ["Baños", String(p.bathrooms)],
    ["Estac.", String(p.parking)],
    ["Construcción", `${p.builtM2} m²`],
  ];
}

export function PropertyModal({ property: p, onClose }: { property: Property; onClose: () => void }) {
  const images = p.images ?? [];
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-start justify-center bg-[rgba(20,36,27,0.55)] backdrop-blur-[3px] p-[18px] overflow-y-auto"
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-crema max-w-[780px] w-full rounded-[5px] overflow-hidden my-[24px]">
        {/* Main image */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {current ? (
            <Image
              src={listingImageUrl(current, 1280, 720)}
              alt={p.title}
              fill
              sizes="(max-width:820px) 100vw, 780px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 card-img-gradient flex items-center justify-center">
              <GableGlyph className="w-[18%] text-[#3c5343] opacity-40" />
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-[12px] top-[12px] w-9 h-9 rounded-full bg-crema text-pino text-[1.1rem] leading-none flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="p-[24px] pb-[28px]">
          {/* Thumbnails (only when more than one photo) */}
          {images.length > 1 && (
            <div className="flex gap-[8px] flex-wrap mb-[18px]">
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

          <h3 className="font-display font-bold text-[1.7rem] mt-[0.1em] mb-[0.2em]">{p.title}</h3>
          <div className="text-[0.84rem] text-salvia">{p.colonia}, León, Gto.</div>

          <div className="font-mono text-[1.4rem] text-pino my-[14px]">
            {formatPrice(p.price)}
            {p.operation === "Renta" && <span className="text-[0.8rem] text-salvia"> /mes</span>}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-[18px] py-[18px] border-y border-linea">
            {specPairs(p).map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-salvia">{k}</div>
                <div className="font-mono text-[1rem] text-tinta mt-[2px]">{v}</div>
              </div>
            ))}
          </div>

          <p className="text-[#33433a] mb-[18px] max-w-[60ch]">{p.description}</p>

          {/* Real map — only shows when the listing has a location */}
          {p.mapAddress && (
            <div className="mb-[20px] rounded-[4px] overflow-hidden border border-linea">
              <iframe
                title={`Ubicación de ${p.title}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(p.mapAddress)}&z=15&output=embed`}
                className="w-full h-[220px]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}

          <WhatsAppButton
            href={waLink(propertyMessage(p))}
            label="Agenda tu cita"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}