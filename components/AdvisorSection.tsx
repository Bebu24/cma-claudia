import Image from "next/image";
import { site } from "@/lib/site";
import { waGeneric } from "@/lib/whatsapp";

export function AdvisorSection() {
  return (
    <section id="claudia" className="py-[56px] md:py-[72px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <div className="bg-pino text-crema rounded-[14px] p-[32px] md:p-[52px]">
          <span className="font-mono text-[0.72rem] tracking-[0.24em] uppercase text-[#a8c0b2]">
            {site.asesorLabel}
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,4.5vw,2.4rem)] my-[0.4em] text-crema">
            {site.agentName}
          </h2>
          {site.bio.map((para, i) => (
            <p key={i} className="text-[1.02rem] text-[#cdd9d1] mb-[1em] max-w-[62ch]">{para}</p>
          ))}
          <p className="font-display font-semibold italic text-crema mb-[1.4em]">{site.signature}</p>
          <a
            href={waGeneric}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-crema text-pino font-display font-semibold text-[0.95rem] px-6 py-3 rounded-[2px] transition-colors hover:bg-white"
          >
            Asesoría aquí
          </a>
        </div>

        {site.certificate && (
          <a
            href={site.certificate.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[22px] flex items-center gap-[18px] bg-marfil border border-linea rounded-[6px] p-[16px] transition-colors hover:border-linea-fuerte group"
          >
            <Image
              src={site.certificate.image}
              alt={site.certificate.label}
              width={64}
              height={83}
              className="flex-none rounded-[3px] border border-linea object-cover object-top"
            />
            <span className="flex-1">
              <span className="block font-mono text-[0.62rem] tracking-[0.14em] uppercase text-salvia">Certificación</span>
              <span className="block font-display font-semibold text-[1rem] text-tinta mt-[3px]">{site.certificate.label}</span>
              <span className="block text-[0.82rem] text-salvia mt-[2px]">{site.certificate.sub} · Ver certificado (PDF)</span>
            </span>
            <span className="font-mono text-[0.72rem] text-salvia group-hover:text-pino">&rarr;</span>
          </a>
        )}
      </div>
    </section>
  );
}
