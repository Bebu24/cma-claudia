import type { SanityImageSource } from "@sanity/image-url";

export type PropertyStatus = "Disponible" | "Apartada" | "Vendida";
export type Operation = "Venta" | "Renta";
export type PropertyType = "Casa" | "Departamento" | "Terreno" | "Local" | "Oficina";

export interface Property {
  ref: string;          // not shown in the UI; sent in the WhatsApp message
  slug: string;         // URL of the property page, e.g. "casa-en-gran-jardin"
  title: string;
  type: PropertyType;
  operation: Operation;
  colonia: string;
  mapAddress?: string;
  price?: number;       // MXN, monthly for Renta. Empty = "Precio a consultar"
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  builtM2?: number;     // construcción
  lotM2?: number;       // terreno
  status: PropertyStatus;
  featured: boolean;    // shown in the hero
  description: string;
  images?: SanityImageSource[];
}
