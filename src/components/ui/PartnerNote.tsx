import { ExternalLink } from 'lucide-react';
import { site } from '@/config/site';

interface PartnerNoteProps {
  variant?: 'inline' | 'footer';
  className?: string;
}

export function PartnerNote({ variant = 'inline', className = '' }: PartnerNoteProps) {
  const { name, url, services } = site.partners.samhelp;

  if (variant === 'footer') {
    return (
      <p className={`text-xs leading-relaxed text-white/65 ${className}`}>
        RFP &amp; grant writing support:{' '}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-teal hover:underline"
        >
          <span>samhelp.net</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      </p>
    );
  }

  return (
    <p className={`text-sm leading-relaxed text-charcoal ${className}`}>
      For {services}, and other government contract support, reach out to {name} at{' '}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-medium text-teal-deep hover:underline"
      >
        <span>samhelp.net</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </a>
      .
    </p>
  );
}
