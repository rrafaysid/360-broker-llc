import { Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { getPrimaryPhone, type PhoneLine } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';

interface PhoneLinkProps {
  phone?: PhoneLine;
  className?: string;
  showIcon?: boolean;
  children?: ReactNode;
  ariaLabel?: string;
}

export function PhoneLink({
  phone,
  className = '',
  showIcon = true,
  children,
  ariaLabel,
}: PhoneLinkProps) {
  const line = phone ?? getPrimaryPhone();

  return (
    <a
      href={`tel:${line.e164}`}
      onClick={() => trackPhoneClick(line.label, line.display)}
      aria-label={ariaLabel ?? `Call ${line.label}: ${line.display}`}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children ?? line.display}</span>
    </a>
  );
}
