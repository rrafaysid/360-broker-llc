import { Briefcase, Building2, Globe, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ServiceIcon } from './ServiceIcon';

interface SiteImageProps {
  slot: string;
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  aspectClass?: string;
  category?: 'restoration' | 'brokerage' | 'facility' | 'global';
  serviceSlug?: string;
  priority?: boolean;
  zoomOnGroupHover?: boolean;
}

export function SiteImage({
  slot,
  src,
  alt,
  width = 800,
  height = 533,
  className = '',
  aspectClass = 'aspect-[3/2]',
  category = 'restoration',
  serviceSlug,
  priority = false,
  zoomOnGroupHover = false,
}: SiteImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-charcoal/15 bg-ink-navy ${aspectClass} ${className}`}
        data-image-slot={slot}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover contrast-[1.04] transition-transform duration-500 ${
            zoomOnGroupHover ? 'group-hover:scale-105' : ''
          }`}
        />
        {/* Unified ink-navy to teal duotone scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-navy/60 via-ink-navy/25 to-teal-900/35"
        />
      </div>
    );
  }

  const FallbackIcon =
    category === 'brokerage'
      ? Briefcase
      : category === 'facility'
        ? Building2
        : category === 'global'
          ? Globe
          : ShieldCheck;

  return (
    <div
      role="img"
      aria-label={alt}
      data-image-slot={slot}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-ink-navy via-[#132938] to-teal-900 p-6 text-center ${aspectClass} ${className}`}
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* 360° open-arc motif */}
      <svg
        className={`pointer-events-none absolute h-48 w-48 opacity-20 transition-transform duration-700 ${
          zoomOnGroupHover ? 'group-hover:scale-110' : ''
        }`}
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="100"
          r="84"
          stroke="#00A8B5"
          strokeWidth="4"
          strokeDasharray="44 18 28 18"
          strokeLinecap="round"
        />
        <circle
          cx="100"
          cy="100"
          r="62"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="24 20"
          strokeOpacity="0.4"
        />
      </svg>

      <div
        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-teal/40 bg-white/10 text-teal backdrop-blur-xs transition-transform duration-500 ${
          zoomOnGroupHover ? 'group-hover:scale-110' : ''
        }`}
      >
        {serviceSlug ? (
          <ServiceIcon slug={serviceSlug} className="h-6 w-6 text-teal" />
        ) : (
          <FallbackIcon className="h-6 w-6 text-teal" strokeWidth={1.5} aria-hidden="true" />
        )}
      </div>
      <span className="relative z-10 mt-3 max-w-xs text-xs font-medium leading-snug tracking-wide text-white/80">
        {alt}
      </span>
    </div>
  );
}
