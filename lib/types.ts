// Listing schema. This same shape becomes the Sanity document in chunk 2,
// so changing a field here later means changing it in two places — worth
// settling now while the data is still local.

import type { SanityImageSource } from "@sanity/image-url";

export type PropertyStatus = "Disponible" | "Apartada" | "Vendida";
export type Operation = "Venta" | "Renta";
export type PropertyType = "Casa" | "Departamento" | "Terreno" | "Local" | "Oficina";

export interface Property {
  ref: string;          // admin-only code; never shown in the UI, but rides in the WhatsApp message
  slug: string;         // URL of the property page, e.g. "casa-en-gran-jardin"
  title: string;
  type: PropertyType;
  operation: Operation;
  colonia: string;
  mapAddress?: string;  // optional location for the map embed
  price?: number;       // MXN (monthly for Renta). Empty ⇒ "Precio a consultar".
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  builtM2?: number;     // construcción
  lotM2?: number;       // terreno
  status: PropertyStatus;
  featured: boolean;    // pins the property into the hero
  description: string;
  images?: SanityImageSource[];   // listing photos from Sanity
}
