import type { Property } from "./types";
import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import {
  PROPERTIES_QUERY,
  FEATURED_QUERY,
  PROPERTY_BY_SLUG_QUERY,
  SLUGS_QUERY,
} from "@/sanity/queries";

// ⚠ PLACEHOLDER DATA — five invented León listings. Used only as a fallback
// before the Sanity project is configured (no NEXT_PUBLIC_SANITY_PROJECT_ID).
// Once Sanity is connected, real listings come from the Content Lake instead.

const placeholderProperties: Property[] = [
  {
    ref: "CMA-150",
    slug: "casa-en-lomas-del-campestre",
    title: "Casa en Lomas del Campestre",
    type: "Casa",
    operation: "Venta",
    colonia: "Lomas del Campestre",
    price: 6950000,
    bedrooms: 4,
    bathrooms: 4,
    parking: 3,
    builtM2: 320,
    lotM2: 300,
    status: "Disponible",
    featured: true,
    description:
      "Residencia de una sola planta con jardín maduro, doble altura en el área social y cochera para tres autos. Acabados de primera y ubicación en privada con vigilancia.",
  },
  {
    ref: "CMA-118",
    slug: "casa-en-gran-jardin",
    title: "Casa en Gran Jardín",
    type: "Casa",
    operation: "Venta",
    colonia: "Gran Jardín",
    price: 4850000,
    bedrooms: 3,
    bathrooms: 3.5,
    parking: 2,
    builtM2: 240,
    lotM2: 180,
    status: "Disponible",
    featured: false,
    description:
      "Casa contemporánea en una de las zonas de mayor plusvalía de León. Cocina integral, roof garden y cuarto de servicio. Lista para habitarse.",
  },
  {
    ref: "CMA-126",
    slug: "departamento-en-valle-del-campestre",
    title: "Departamento en Valle del Campestre",
    type: "Departamento",
    operation: "Renta",
    colonia: "Valle del Campestre",
    price: 19500,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    builtM2: 98,
    lotM2: 0,
    status: "Disponible",
    featured: false,
    description:
      "Departamento luminoso en tercer piso con elevador, amenidades y excelente conectividad. Ideal para pareja o profesionista. Renta mensual, mínimo 12 meses.",
  },
  {
    ref: "CMA-141",
    slug: "terreno-en-canada-del-refugio",
    title: "Terreno en Cañada del Refugio",
    type: "Terreno",
    operation: "Venta",
    colonia: "Cañada del Refugio",
    price: 2900000,
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    builtM2: 0,
    lotM2: 360,
    status: "Apartada",
    featured: false,
    description:
      "Terreno plano y regular en zona residencial consolidada, listo para construir. Servicios completos a pie de lote. Apartado, consulta disponibilidad.",
  },
  {
    ref: "CMA-134",
    slug: "casa-en-jardines-del-moral",
    title: "Casa en Jardines del Moral",
    type: "Casa",
    operation: "Venta",
    colonia: "Jardines del Moral",
    price: 3250000,
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    builtM2: 190,
    lotM2: 200,
    status: "Vendida",
    featured: false,
    description:
      "Casa familiar bien conservada en colonia tradicional, cerca de escuelas y avenidas principales. Esta propiedad ya fue vendida — se muestra como referencia de lo colocado.",
  },
];

// Available/reserved first, sold last (stable: preserves query order within groups).
function soldLast(list: Property[]): Property[] {
  const rank = (p: Property) => (p.status === "Vendida" ? 1 : 0);
  return [...list].sort((a, b) => rank(a) - rank(b));
}

export async function getProperties(): Promise<Property[]> {
  if (!isSanityConfigured) return soldLast(placeholderProperties);
  try {
    return soldLast(await client.fetch<Property[]>(PROPERTIES_QUERY));
  } catch (e) {
    console.error("Sanity: no se pudieron cargar las propiedades:", e);
    return [];
  }
}

export async function getFeaturedProperty(): Promise<Property | null> {
  if (!isSanityConfigured) {
    return placeholderProperties.find((p) => p.featured) ?? placeholderProperties[0] ?? null;
  }
  try {
    return (await client.fetch<Property | null>(FEATURED_QUERY)) ?? null;
  } catch (e) {
    console.error("Sanity: no se pudo cargar la propiedad destacada:", e);
    return null;
  }
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  if (!isSanityConfigured) {
    return placeholderProperties.find((p) => p.slug === slug) ?? null;
  }
  try {
    return (await client.fetch<Property | null>(PROPERTY_BY_SLUG_QUERY, { slug })) ?? null;
  } catch (e) {
    console.error("Sanity: no se pudo cargar la propiedad:", e);
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return placeholderProperties.map((p) => p.slug);
  try {
    const rows = await client.fetch<{ slug: string }[]>(SLUGS_QUERY);
    return rows.map((r) => r.slug);
  } catch (e) {
    console.error("Sanity: no se pudieron cargar los enlaces:", e);
    return [];
  }
}
