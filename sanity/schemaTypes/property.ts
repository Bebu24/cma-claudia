import { defineType, defineField } from "sanity";

// This schema IS Claudia's editing form. Field titles/descriptions are in
// Spanish because she is the one filling it in. Fields that don't apply to
// land (recámaras, baños, etc.) hide automatically when Tipo = Terreno.

export const property = defineType({
  name: "property",
  title: "Propiedad",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      description: "Ej. Casa en Gran Jardín",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Enlace (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description:
        "Haz clic en «Generate» para crearlo a partir del título. Es la dirección de la página de esta propiedad.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "ref",
      title: "Código de referencia",
      type: "string",
      description: "Solo para tu control interno. No se muestra en el sitio.",
    }),
    defineField({
      name: "operation",
      title: "Operación",
      type: "string",
      options: { list: ["Venta", "Renta"], layout: "radio" },
      initialValue: "Venta",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "propertyType",
      title: "Tipo de propiedad",
      type: "string",
      options: { list: ["Casa", "Departamento", "Terreno", "Local", "Oficina"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "colonia",
      title: "Colonia",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "mapAddress",
      title: "Ubicación para el mapa (opcional)",
      type: "string",
      description:
        "Colonia, calle o dirección. Se muestra en un mapa en la página. Déjalo vacío para no mostrar el mapa.",
    }),
    defineField({
      name: "price",
      title: "Precio (MXN)",
      type: "number",
      description: "Déjalo vacío para mostrar «Precio a consultar». Para renta, es el precio mensual.",
      validation: (r) => r.positive(),
    }),
    defineField({
      name: "status",
      title: "Estado",
      type: "string",
      options: { list: ["Disponible", "Apartada", "Vendida"], layout: "radio" },
      initialValue: "Disponible",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Destacada",
      type: "boolean",
      description: "Si se activa, aparece en la portada.",
      initialValue: false,
    }),
    defineField({
      name: "bedrooms",
      title: "Recámaras",
      type: "number",
      hidden: ({ document }) => document?.propertyType === "Terreno",
    }),
    defineField({
      name: "bathrooms",
      title: "Baños",
      type: "number",
      hidden: ({ document }) => document?.propertyType === "Terreno",
    }),
    defineField({
      name: "parking",
      title: "Estacionamientos",
      type: "number",
      hidden: ({ document }) => document?.propertyType === "Terreno",
    }),
    defineField({
      name: "builtM2",
      title: "Construcción (m²)",
      type: "number",
      hidden: ({ document }) => document?.propertyType === "Terreno",
    }),
    defineField({
      name: "lotM2",
      title: "Terreno (m²)",
      type: "number",
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "images",
      title: "Fotos",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      options: { layout: "grid" },
    }),
  ],
  preview: {
    select: { title: "title", colonia: "colonia", status: "status", media: "images.0" },
    prepare({ title, colonia, status, media }) {
      return {
        title: title ?? "Sin título",
        subtitle: [status, colonia].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
