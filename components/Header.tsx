import Link from "next/link";
import { site } from "@/lib/site";
import { BrandMark } from "./icons";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-crema/85 backdrop-blur-md border-b border-linea">
      <div className="mx-auto max-w-[1180px] px-[22px] h-[70px] flex items-center justify-between">
        <Link href="/#top" className="flex items-center gap-[12px]" aria-label={`${site.brandName}, inicio`}>
          <BrandMark className="w-[44px] h-[44px] text-pino flex-none" />
          <span className="font-display font-extrabold tracking-[0.34em] text-[1.2rem] text-pino pl-[0.34em]">
            {site.brandName}
          </span>
        </Link>

        <div className="flex items-center gap-[30px]">
          <nav className="hidden md:flex gap-[30px] items-center" aria-label="Principal">
            <Link href="/#top" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">Destacada</Link>
            <Link href="/#propiedades" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">Propiedades</Link>
            <Link href="/#claudia" className="text-[0.88rem] font-medium opacity-80 hover:opacity-100">{site.asesorLabel}</Link>
          </nav>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
