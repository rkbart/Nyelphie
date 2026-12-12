import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1.2" />
      <ellipse cx="20" cy="25.6" rx="7.4" ry="6.3" />
      <ellipse cx="11.9" cy="17.8" rx="3.1" ry="4.1" transform="rotate(-18 11.9 17.8)" />
      <ellipse cx="17.2" cy="13.3" rx="3.1" ry="4.2" transform="rotate(-6 17.2 13.3)" />
      <ellipse cx="23.2" cy="13.2" rx="3.1" ry="4.2" transform="rotate(7 23.2 13.2)" />
      <ellipse cx="28.4" cy="17.6" rx="3.1" ry="4.1" transform="rotate(18 28.4 17.6)" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Nyelphie Pet Supplies — home">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine text-cream transition-transform duration-500 group-hover:rotate-6">
        <LogoMark className="h-6 w-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-tight">Nyelphie</span>
        {!compact && (
          <span className="eyebrow mt-1 text-[0.5rem] tracking-[0.26em] text-cocoa">
            Pet Supplies · QC
          </span>
        )}
      </span>
    </Link>
  );
}
