import { site } from "@/lib/site";
import { waGeneric } from "@/lib/whatsapp";
import { BrandMark } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-crema/85 backdrop-blur-md border-b border-linea">
      <div className="mx-auto max-w-[1180px] px-[22px] h-[66px] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-[11px]" aria-label={`${site.brandName} ${site.agentShort}, inicio`}>
          <BrandMark className="w-[30px] h-[30px] text-pino flex-none" />
          <span className="flex flex-col leading-none">
            <span className="font-display font-extrabold tracking-[0.34em] text-[1.02rem] text-pino pl-[0.34em]">
              {site.brandName}
            </span>
            <span className="font-mono text-[0.6rem] tracking-[0.16em] text-salvia uppercase mt-[3px]">
              {site.agentShort}
            </span>
          </span>
        </a>

        <nav className="hidden md:flex gap-[30px] items-center" aria-label="Principal">
          <a href="#propiedades" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">Propiedades</a>
          <a href="#claudia" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">{site.asesorLabel}</a>
          <a href="#contacto" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">Contacto</a>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton href={waGeneric} label="WhatsApp" size="sm" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
