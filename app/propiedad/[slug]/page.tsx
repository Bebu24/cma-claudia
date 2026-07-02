import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPropertyBySlug, getAllSlugs } from "@/lib/data";
import type { Property } from "@/lib/types";
import { site } from "@/lib/site";
import { priceText } from "@/lib/format";
import { waLink, propertyMessage } from "@/lib/whatsapp";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PropertyGallery } from "@/components/PropertyGallery";
import { WhatsAppButton } from "@/components/WhatsAppButton";

// Pre-render one page per listing at build time.
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

// Per-property <title> and description — what Google and WhatsApp previews see.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPropertyBySlug(slug);
  if (!p) return { title: "Propiedad no encontrada" };
  return {
    title: `${p.title} — ${site.brandName} · ${site.agentShort}`,
    description: `${p.type} en ${p.operation.toLowerCase()} en ${p.colonia}, ${site.cityShort}. ${priceText(p.price)}${p.price != null && p.operation === "Renta" ? " /mes" : ""}.`,
  };
}

function specPairs(p: Property): [string, string][] {
  // Only the specs the listing actually has; empty fields are skipped.
  const pairs: ([string, string] | null)[] =
    p.type === "Terreno"
      ? [
          p.lotM2 != null ? ["Terreno", `${p.lotM2} m²`] : null,
          ["Operación", p.operation],
          ["Tipo", p.type],
          ["Estado", p.status],
        ]
      : [
          p.bedrooms != null ? ["Recámaras", String(p.bedrooms)] : null,
          p.bathrooms != null ? ["Baños", String(p.bathrooms)] : null,
          p.parking != null ? ["Estac.", String(p.parking)] : null,
          p.builtM2 != null ? ["Construcción", `${p.builtM2} m²`] : null,
        ];
  return pairs.filter((x): x is [string, string] => x !== null);
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const p = await getPropertyBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <Header />
      <main className="py-[34px]">
        <div className="mx-auto max-w-[820px] px-[22px]">
          <Link
            href="/#propiedades"
            className="inline-block font-mono text-[0.78rem] tracking-[0.08em] uppercase text-salvia hover:text-pino mb-[18px]"
          >
            ← Volver a propiedades
          </Link>

          <PropertyGallery images={p.images ?? []} title={p.title} />

          <div className="mt-[22px]">
            <h1 className="font-display font-bold text-[clamp(1.7rem,5vw,2.3rem)]">{p.title}</h1>
            <div className="text-[0.9rem] text-salvia mt-[4px]">{p.colonia}, León, Gto.</div>

            <div className="font-mono text-[1.5rem] text-pino my-[16px]">
              {priceText(p.price)}
              {p.price != null && p.operation === "Renta" && <span className="text-[0.85rem] text-salvia"> /mes</span>}
            </div>

            {specPairs(p).length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-[18px] py-[18px] border-y border-linea">
              {specPairs(p).map(([k, v]) => (
                <div key={k}>
                  <div className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-salvia">{k}</div>
                  <div className="font-mono text-[1rem] text-tinta mt-[2px]">{v}</div>
                </div>
              ))}
            </div>
            )}

            {p.description && <p className="text-[#33433a] mb-[20px] max-w-[62ch]">{p.description}</p>}

            {p.mapAddress && (
              <div className="mb-[22px] rounded-[4px] overflow-hidden border border-linea">
                <iframe
                  title={`Ubicación de ${p.title}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(p.mapAddress)}&z=15&output=embed`}
                  className="w-full h-[240px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}

            <WhatsAppButton href={waLink(propertyMessage(p))} label="Agenda tu cita" className="w-full sm:w-auto" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
