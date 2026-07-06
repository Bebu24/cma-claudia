import { site } from "@/lib/site";
import { waGeneric } from "@/lib/whatsapp";
import { GableGlyph } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";

export function AdvisorSection() {
  return (
    <section id="claudia" className="py-[64px] bg-[#e2eae4] border-t border-b border-[#cdddd1]">
      <div className="mx-auto max-w-[1180px] px-[22px] grid gap-[30px] md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div className="photo-gradient md:max-w-[320px] aspect-[4/5] rounded-[4px] flex flex-col items-center justify-center gap-[10px]">
          <GableGlyph className="w-[38%] text-crema opacity-40" />
          <small className="font-mono text-[0.62rem] tracking-[0.12em] uppercase text-[#a8c0b2]">
            Foto de {site.agentShort.split(" ")[0]} · pendiente
          </small>
        </div>

        <div>
          <span className="font-mono text-[0.72rem] tracking-[0.22em] uppercase text-salvia">{site.asesorLabel}</span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,4.5vw,2.4rem)] my-[0.4em]">{site.agentName}</h2>
          {site.bio.map((para, i) => (
            <p key={i} className="text-[1.02rem] text-[#33433a] mb-[1em] max-w-[54ch]">{para}</p>
          ))}
          <p className="font-display font-semibold italic text-pino mb-[1em]">{site.signature}</p>
          <WhatsAppButton href={waGeneric} label="Contactar" />
        </div>
      </div>
    </section>
  );
}