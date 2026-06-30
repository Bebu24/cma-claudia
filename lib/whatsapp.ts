import { site } from "./site";
import type { Property } from "./types";

// Builds a correctly-encoded wa.me link. encodeURIComponent keeps accents/ñ safe.
export function waLink(message: string, phone: string = site.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Generic "get in touch" link used by the header, advisor section and footer.
export const waGeneric = waLink(
  `Hola ${site.agentShort}, me gustaría asesoría para encontrar una propiedad en ${site.cityShort}.`,
);

// Per-property link. The REF is invisible in the UI but included here so the
// lead lands in Claudia's phone already identified.
export function propertyMessage(p: Property): string {
  return `Hola ${site.agentShort}, vi la propiedad ${p.ref} (${p.title}) en tu sitio y me gustaría más información. ¿Podríamos agendar una visita?`;
}
