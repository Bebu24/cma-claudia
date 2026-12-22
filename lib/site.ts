// Per-client settings. Brand colors are in globals.css.

export const site = {
  // Used in the sitemap, robots.txt and share links.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  brandName: "CMA",
  agentName: "Claudia Madrigal Andaluz",
  agentShort: "Claudia Madrigal",

  asesorLabel: "Asesora",

  city: "León, Guanajuato",
  cityShort: "León",
  tagline: "Encontremos tu próximo hogar",

  // wa.me format. Check 52 vs 521 on a real phone.
  whatsapp: "524772072384",
  whatsappDisplay: "477 207 2384",

  // Placeholder copy.
  bio: [
    "Claudia ha acompañado a familias de León durante más de doce años en una de las decisiones más importantes de su vida: encontrar el lugar correcto para vivir.",
    "Su trabajo se concentra por completo en León, Guanajuato, lo que le permite conocer a fondo cada colonia, sus precios reales y el tipo de vida que ofrece. No trabaja con prisa ni con presión: escucha lo que cada familia necesita y solo muestra propiedades que valen su tiempo.",
  ],
  signature: "Encontremos tu próximo hogar.",

  // Files in public/docs/. Null hides the section.
  certificate: {
    image: "/docs/certificado-preview.webp",
    pdf: "/docs/certificado.pdf",
    label: "Asesoría en comercialización de bienes inmuebles",
    sub: "Certificación CONOCER · EC0110.02",
  },
} as const;
