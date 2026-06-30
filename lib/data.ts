import type { Property } from "./types";

// ⚠ PLACEHOLDER DATA — five invented León listings, for the prototype build only.
// Chunk 2 replaces the bodies of the getters below with Sanity fetches; the
// component tree never changes because it only ever calls getProperties().

const properties: Property[] = [
  {
    ref: "CMA-150",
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

export async function getProperties(): Promise<Property[]> {
  return properties;
}

export async function getFeaturedProperty(): Promise<Property> {
  return properties.find((p) => p.featured) ?? properties[0];
}
