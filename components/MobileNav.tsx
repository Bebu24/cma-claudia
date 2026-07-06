"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { MenuIcon, CloseIcon } from "./icons";

const links = [
  { href: "#top", label: "Destacada" },
  { href: "#propiedades", label: "Propiedades" },
  { href: "#claudia", label: site.asesorLabel },
  { href: "#contacto", label: "Contacto" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="flex items-center justify-center w-9 h-9 text-pino"
      >
        {open ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-[66px] bg-crema border-b border-linea shadow-[0_14px_30px_-24px_rgba(20,36,27,0.6)]"
        >
          <nav className="mx-auto max-w-[1180px] px-[22px] py-2 flex flex-col" aria-label="Navegación móvil">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[0.95rem] font-medium border-b border-linea last:border-b-0"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}