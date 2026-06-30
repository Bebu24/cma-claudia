import { site } from "@/lib/site";
import { waGeneric } from "@/lib/whatsapp";
import { BrandMark } from "./icons";

export function Footer() {
  return (
    <footer id="contacto" className="bg-pino text-crema pt-[46px] pb-[30px]">
      <div className="mx-auto max-w-[1180px] px-[22px] grid gap-[26px] md:grid-cols-[1.4fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-[11px] mb-[14px]">
            <BrandMark className="w-[30px] h-[30px] text-crema flex-none" />
            <span className="flex flex-col leading-none">
              <span className="font-display font-extrabold tracking-[0.34em] text-[1.02rem] text-crema pl-[0.34em]">
                {site.brandName}
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.16em] uppercase text-[#a8c0b2] mt-[3px]">
                {site.agentShort}
              </span>
            </span>
          </a>
          <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]">{site.tagline}.</p>
          <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]">Atención exclusiva en {site.city}.</p>
        </div>

        <div className="grid grid-cols-2 gap-[22px]">
          <div>
            <div className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[#a8c0b2] mb-[9px]">Contacto</div>
            <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]">
              <a href={waGeneric} target="_blank" rel="noopener noreferrer" className="border-b border-white/25">
                WhatsApp {site.whatsappDisplay}
              </a>
            </p>
            <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]">{site.cityShort}, Gto.</p>
          </div>
          <div>
            <div className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[#a8c0b2] mb-[9px]">Secciones</div>
            <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]"><a href="#propiedades" className="border-b border-white/25">Propiedades</a></p>
            <p className="text-[0.92rem] text-[#cdd9d1] my-[5px]"><a href="#claudia" className="border-b border-white/25">{site.asesorLabel}</a></p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1180px] px-[22px] border-t border-[#345545] mt-[30px] pt-[18px] flex justify-between flex-wrap gap-2 text-[0.76rem] text-[#9fb3a6]">
        <span>© 2026 {site.brandName} · {site.agentShort}</span>
        <span>{site.tagline}</span>
      </div>
    </footer>
  );
}
