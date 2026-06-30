import { WhatsAppIcon } from "./icons";

type Props = {
  href: string;
  label: string;
  size?: "sm" | "md";
  className?: string;
};

export function WhatsAppButton({ href, label, size = "md", className = "" }: Props) {
  const sizing =
    size === "sm"
      ? "text-[0.85rem] px-4 py-[0.55rem]"
      : "text-[0.92rem] px-5 py-3";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-pino text-crema font-display font-semibold rounded-[2px] transition-colors hover:bg-pino-soft ${sizing} ${className}`}
    >
      <WhatsAppIcon className="w-[1.05em] h-[1.05em] flex-none" />
      {label}
    </a>
  );
}
