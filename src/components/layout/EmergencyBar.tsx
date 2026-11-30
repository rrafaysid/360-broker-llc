import { Mail, PhoneCall } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';

export function EmergencyBar() {
  const primary = getPrimaryPhone();

  return (
    <div className="border-b border-white/10 bg-ink-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          <span className="font-semibold tracking-wide text-white/90">
            Dispatch open · 24/7/365
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`tel:${primary.e164}`}
            onClick={() => trackPhoneClick(primary.label, primary.display)}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-teal"
          >
            <PhoneCall className="h-3.5 w-3.5 text-red-soft" aria-hidden="true" />
            <span>{primary.display}</span>
          </a>

          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-1.5 text-white/80 transition hover:text-teal sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            <span>{site.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
