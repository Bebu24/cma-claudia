import { waGeneric } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={waGeneric}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-pino text-crema flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(20,36,27,0.5)] transition-transform hover:scale-105 hover:bg-pino-soft"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
