// ⚠ PLACEHOLDER TESTIMONIALS — invented quotes to judge the design.
// Replace with real client quotes (with their permission) before launch.

export interface Testimonial {
  quote: string;
  name: string;
  detail: string; // e.g. "Compró casa en Gran Jardín · 2025"
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Claudia nos acompañó en todo el proceso sin presionarnos. Encontró exactamente lo que buscábamos y en la zona que queríamos.",
    name: "M. Hernández",
    detail: "Compró casa · León, 2025",
  },
  {
    quote:
      "Muy profesional y clara con los números desde el primer día. Vendió nuestra casa en menos tiempo del que esperábamos.",
    name: "R. y L. Gutiérrez",
    detail: "Vendieron casa · León, 2024",
  },
  {
    quote:
      "Conoce León colonia por colonia. Nos mostró solo opciones que valían la pena y eso nos ahorró semanas de búsqueda.",
    name: "A. Torres",
    detail: "Rentó departamento · León, 2025",
  },
];
