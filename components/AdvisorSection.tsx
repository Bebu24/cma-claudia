import { site } from "@/lib/site";
import { waGeneric } from "@/lib/whatsapp";
import { GableGlyph } from "./icons";

export function AdvisorSection() {
  const firstName = site.agentShort.split(" ")[0];

  return (
    <section id="claudia" className="py-[56px] md:py-[72px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        {/* Dark contained panel — sets the advisor apart from the light property grid */}
        <div className="bg-pino text-crema rounded-[14px] overflow-hidden grid md:grid-cols-[0.85fr_1.15fr] items-stretch">
          {/* Photo (placeholder until Claudia's photo arrives) */}
          <div className="relative min-h-[260px] md:min-h-full bg-[#1a3327] flex flex-col items-center justify-center gap-[12px] p-[30px]">
            <GableGlyph className="w-[32%] text-[#7f9d8c] opacity-70" />
            <small className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#a8c0b2]">
              Foto de {firstName} · pendiente
            </small>
          </div>

          {/* Text */}
          <div className="p-[32px] md:p-[52px]">
            <span className="font-mono text-[0.72rem] tracking-[0.24em] uppercase text-[#a8c0b2]">
              {site.asesorLabel}
            </span>
            <h2 className="font-display font-bold text-[clamp(1.7rem,4.5vw,2.4rem)] my-[0.4em] text-crema">
              {site.agentName}
            </h2>
            {site.bio.map((para, i) => (
              <p key={i} className="text-[1.02rem] text-[#cdd9d1] mb-[1em] max-w-[52ch]">{para}</p>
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
        </div>
      </div>
    </section>
  );
}