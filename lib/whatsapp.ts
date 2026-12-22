import { site } from "./site";
import type { Property } from "./types";

export function waLink(message: string, phone: string = site.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const waGeneric = waLink(
  `Hola ${site.agentShort}, me gustaría asesoría para encontrar una propiedad en ${site.cityShort}.`,
);

// Includes the listing REF so the lead can be identified.
export function propertyMessage(p: Property): string {
  return `Hola ${site.agentShort}, vi la propiedad ${p.ref} (${p.title}) en tu sitio y me gustaría más información. ¿Podríamos agendar una visita?`;
}
