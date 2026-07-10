import { waGeneric } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={waGeneric}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_12px_32px_-8px_rgba(20,36,27,0.45)] transition-transform hover:scale-105 hover:bg-[#1eb457]"
    >
      <WhatsAppIcon className="w-8 h-8" />
    </a>
  );
}
