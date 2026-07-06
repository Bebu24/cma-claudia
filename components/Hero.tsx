import Image from "next/image";
import type { Property } from "@/lib/types";
import { site } from "@/lib/site";
import { priceText } from "@/lib/format";
import { listingImageUrl } from "@/sanity/image";
import { GableGlyph } from "./icons";

export function Hero({ featured }: { featured: Property | null }) {
  const heroImg = featured?.images?.[0];
  return (
    <section className="min-h-[calc(100svh-70px)] flex items-center py-[40px]">
      <div className="mx-auto max-w-[1180px] w-full px-[22px] grid gap-[34px] md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <span className="font-mono text-[0.72rem] tracking-[0.22em] uppercase text-salvia">
            {site.city}
          </span>
          <h1 className="font-display font-extrabold text-tinta text-[clamp(2.6rem,8vw,4.4rem)] my-[0.32em]">
            Encontremos tu <span className="text-pino">próximo hogar</span>.
          </h1>
          <p className="text-[1.08rem] max-w-[30ch] text-[#33433a]">
            Asesoría inmobiliaria personal en {site.cityShort}. Solo propiedades que valen tu tiempo,
            con quien conoce la ciudad colonia por colonia.
          </p>
          <div className="flex gap-3 flex-wrap mt-[26px]">
            <a
              href="#propiedades"
              className="inline-flex items-center gap-2 font-display font-semibold text-[0.92rem] px-5 py-3 rounded-[2px] border border-linea-fuerte text-pino transition-colors hover:border-pino hover:bg-pino/5"
            >
              Ver propiedades
            </a>
          </div>
        </div>

        <div className="relative md:max-w-[420px] md:ml-auto w-full">
          <div className="gable-clip relative hero-gradient aspect-[4/4.4] w-full overflow-hidden flex items-end justify-center p-[26px]">
            {heroImg ? (
              <Image
                src={listingImageUrl(heroImg, 720, 800)}
                alt={featured?.title ?? "Propiedad destacada"}
                fill
                sizes="(max-width:768px) 100vw, 420px"
                priority
                className="object-cover"
              />
            ) : (
              <GableGlyph className="w-[46%] text-crema opacity-50" />
            )}
          </div>

          {featured && (
            <div className="absolute left-[14px] -bottom-[16px] bg-marfil border border-linea rounded-[3px] px-[15px] py-[13px] shadow-[0_14px_34px_-22px_rgba(20,36,27,0.6)]">
              <span className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-salvia">Destacada</span>
              <div className="font-mono font-medium text-[1.05rem] text-pino mt-[3px]">{priceText(featured.price)}</div>
              <div className="text-[0.78rem] text-salvia mt-[1px]">{featured.type} · {featured.colonia}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}