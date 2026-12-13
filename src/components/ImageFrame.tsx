import { useState } from 'react';

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ImageFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'LEAD Academy Photography',
}: ImageFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center bg-[#EBE8E1] text-[#171717] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="px-6 py-8 text-center">
          <div className="mx-auto mb-3 h-px w-10 bg-[#C51E2B]" aria-hidden="true" />
          <p className="font-display text-sm font-semibold tracking-tight text-[#171717]">
            {fallbackTitle}
          </p>
          <p className="mt-1 text-xs text-neutral-600">Anantnag, Kashmir</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE7E0] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
