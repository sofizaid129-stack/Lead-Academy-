interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export function BrandMark({ variant = 'light', showTagline = false }: BrandMarkProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#171717]';
  const subColor = variant === 'dark' ? 'text-neutral-400' : 'text-neutral-600';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="6" fill="#C51E2B" />
        <path d="M10.5 9.5H14.5V22.5H25.5V26.5H10.5V9.5Z" fill="#FFFFFF" />
        <rect x="19" y="9.5" width="6.5" height="3.5" fill="#FFFFFF" fillOpacity="0.88" />
        <rect x="19" y="15.5" width="4.5" height="3.5" fill="#FFFFFF" fillOpacity="0.62" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-[-0.02em] ${textColor}`}
        >
          LEAD Academy
        </span>
        {showTagline && (
          <span className={`mt-1 text-[11px] font-medium tracking-[0.04em] ${subColor}`}>
            Hub of Commerce &amp; Arts
          </span>
        )}
      </span>
    </span>
  );
}
