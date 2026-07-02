import Image from "next/image";
import Link from "next/link";
import type { Property, PropertyStatus } from "@/lib/types";
import { priceText } from "@/lib/format";
import { listingImageUrl } from "@/sanity/image";
import { BedIcon, BathIcon, CarIcon, AreaIcon, GableGlyph } from "./icons";

const badgeColor: Record<PropertyStatus, string> = {
  Disponible: "text-disp",
  Apartada: "text-apar",
  Vendida: "text-vend",
};
const dotColor: Record<PropertyStatus, string> = {
  Disponible: "bg-disp",
  Apartada: "bg-apar",
  Vendida: "bg-vend",
};

function Specs({ p }: { p: Property }) {
  const item = "flex items-center gap-[5px] font-mono text-[0.78rem] text-[#3a4a40]";
  const icon = "w-[15px] h-[15px] text-salvia";

  // Only render the specs the listing actually has; empty fields show nothing.
  const entries: React.ReactNode[] =
    p.type === "Terreno"
      ? [
          p.lotM2 != null && (
            <span key="lot" className={item}><AreaIcon className={icon} />{p.lotM2} m² terreno</span>
          ),
        ]
      : [
          p.bedrooms != null && (
            <span key="rec" className={item}><BedIcon className={icon} />{p.bedrooms} rec</span>
          ),
          p.bathrooms != null && (
            <span key="ban" className={item}><BathIcon className={icon} />{p.bathrooms} baños</span>
          ),
          p.parking != null && (
            <span key="est" className={item}><CarIcon className={icon} />{p.parking}</span>
          ),
          p.builtM2 != null && (
            <span key="m2" className={item}><AreaIcon className={icon} />{p.builtM2} m²</span>
          ),
        ];

  const visible = entries.filter(Boolean);
  if (visible.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-[13px] pt-[9px] mt-auto border-t border-linea">
      {visible}
    </div>
  );
}

export function PropertyCard({ property: p }: { property: Property }) {
  const sold = p.status === "Vendida";
  const dim = sold ? "saturate-[.45] brightness-[.92]" : "";
  return (
    <Link
      href={`/propiedad/${p.slug}`}
      aria-label={p.title}
      className="group text-left bg-marfil border border-linea rounded-[4px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-[3px] hover:border-linea-fuerte hover:shadow-[0_20px_40px_-28px_rgba(20,36,27,0.55)] focus-visible:outline-2 focus-visible:outline-pino focus-visible:outline-offset-2"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        {p.images?.[0] ? (
          <Image
            src={listingImageUrl(p.images[0], 900, 600)}
            alt={p.title}
            fill
            sizes="(max-width:620px) 100vw, (max-width:980px) 50vw, 33vw"
            className={`object-cover ${dim}`}
          />
        ) : (
          <div className={`absolute inset-0 card-img-gradient flex items-center justify-center ${dim}`}>
            <GableGlyph className="w-[34%] text-[#3c5343] opacity-[0.42]" />
            <span className="absolute right-[8px] bottom-[7px] font-mono text-[0.56rem] tracking-[0.1em] uppercase text-[#3c5343] opacity-60">
              Imagen de muestra
            </span>
          </div>
        )}

        <span className={`absolute left-[10px] top-[10px] inline-flex items-center gap-[6px] bg-marfil rounded-[2px] px-[0.6em] py-[0.32em] font-mono text-[0.66rem] tracking-[0.08em] uppercase shadow-[0_2px_8px_-3px_rgba(0,0,0,0.3)] ${badgeColor[p.status]}`}>
          <span className={`w-[7px] h-[7px] rounded-full ${dotColor[p.status]}`} />
          {p.status}
        </span>
        <span className="absolute right-[10px] top-[10px] bg-pino text-crema font-mono text-[0.62rem] tracking-[0.1em] uppercase px-[0.6em] py-[0.3em] rounded-[2px]">
          {p.operation}
        </span>
        {(p.images?.length ?? 0) > 1 && (
          <span className="absolute left-[10px] bottom-[8px] bg-marfil/90 text-[#3a4a40] font-mono text-[0.6rem] tracking-[0.08em] uppercase px-[0.55em] py-[0.3em] rounded-[2px]">
            {p.images!.length} fotos
          </span>
        )}
        {sold && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="stamp-rot font-display font-extrabold tracking-[0.18em] text-[1.1rem] text-vend border-[2.5px] border-vend rounded-[3px] px-[0.7em] py-[0.25em] bg-marfil/80">
              VENDIDA
            </span>
          </span>
        )}
      </div>

      <div className="p-[15px] pb-[17px] flex flex-col gap-[9px] flex-1">
        <span className="font-display font-semibold text-[1.08rem] text-tinta">{p.title}</span>
        <span className="text-[0.84rem] text-salvia -mt-[4px]">{p.colonia}, León</span>
        <span className="font-mono font-medium text-[1.12rem] text-pino">
          {priceText(p.price)}
          {p.price != null && p.operation === "Renta" && <span className="text-[0.72rem] text-salvia"> /mes</span>}
        </span>
        <Specs p={p} />
      </div>
    </Link>
  );
}
