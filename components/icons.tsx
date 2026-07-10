type IconProps = { className?: string };

// The CMA mark: house/gable outline with the two horizontal rules.
export function BrandMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <path d="M6 26 L30 6 L54 26 L54 54 L6 54 Z" fill="none" stroke="currentColor" strokeWidth={6} />
      <path d="M14 33 H46" stroke="currentColor" strokeWidth={3} />
      <path d="M14 44 H46" stroke="currentColor" strokeWidth={3} />
    </svg>
  );
}

// Simple gable silhouette used as the placeholder glyph and hero motif.
export function GableGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <path d="M8 28 L30 9 L52 28 L52 52 L8 52 Z" fill="none" stroke="currentColor" strokeWidth={3} />
    </svg>
  );
}

export function BedIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M3 12V6h18v6M3 12v6m18-6v6M3 16h18M7 12V9h4v3" />
    </svg>
  );
}

export function BathIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM6 12V6a2 2 0 0 1 4 0" />
    </svg>
  );
}

export function CarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M5 16v2m14-2v2M4 16l1.5-5h13L20 16H4Zm2-1h2m8 0h2" />
    </svg>
  );
}

export function AreaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M4 4h16v16H4zM4 9h16M9 4v16" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.9-4.5-4.1-.1-.2-1-1.4-1-2.6 0-1.3.7-1.9.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3 0 .2 0 .7-.2 1.3Z" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

export function AwardIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
      <circle cx="12" cy="9" r="5.2" />
      <path d="M9.2 13.4 7.6 20l4.4-2.4L16.4 20l-1.6-6.6" />
      <path d="M12 6.6l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z" strokeWidth={1.2} />
    </svg>
  );
}
