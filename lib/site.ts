// ───────────────────────────────────────────────────────────────────
//  PER-SITE CONFIG  ·  This is the file you edit when cloning for a new agent.
//  Everything agent-specific lives here (plus the brand colors in globals.css).
// ───────────────────────────────────────────────────────────────────

export const site = {
  // Public URL of the site. Set NEXT_PUBLIC_SITE_URL to the real domain at
  // deploy time (used for the sitemap, robots.txt and social share links).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  brandName: "CMA",
  agentName: "Claudia Madrigal Andaluz",
  agentShort: "Claudia Madrigal",

  // Spanish gendered role label. "Asesora" for Claudia; flips to "Asesor" for a male agent.
  asesorLabel: "Asesora",

  city: "León, Guanajuato",
  cityShort: "León",
  tagline: "Encontremos tu próximo hogar",

  // León mobile, in wa.me format (52 + 10 digits).
  // ⚠ VERIFY 52 vs 521 routing on a real phone before launch (MX mobile quirk).
  whatsapp: "524772072384",
  whatsappDisplay: "477 207 2384",

  // Advisor bio — placeholder copy, replace with Claudia's own words.
  bio: [
    "Claudia ha acompañado a familias de León durante más de doce años en una de las decisiones más importantes de su vida: encontrar el lugar correcto para vivir.",
    "Su trabajo se concentra por completo en León, Guanajuato, lo que le permite conocer a fondo cada colonia, sus precios reales y el tipo de vida que ofrece. No trabaja con prisa ni con presión: escucha lo que cada familia necesita y solo muestra propiedades que valen su tiempo.",
  ],
  signature: "Encontremos tu próximo hogar.",

  // Certificate shown in the Asesora section. The PDF (CURP redacted) and the
  // preview image live in public/docs/. Set to null to hide.
  certificate: {
    image: "/docs/certificado-preview.webp",
    pdf: "/docs/certificado.pdf",
    label: "Asesoría en comercialización de bienes inmuebles",
    sub: "Certificación CONOCER · EC0110.02",
  },
} as const;
