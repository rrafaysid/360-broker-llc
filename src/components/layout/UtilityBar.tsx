import { Globe, Mail, Phone } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';

export function UtilityBar() {
  const primary = getPrimaryPhone();

  return (
    <div className="border-b border-white/10 bg-ink-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-white/85">
          <Globe className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span className="font-medium tracking-wide">
            Serving clients across the U.S. and internationally
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`tel:${primary.e164}`}
            onClick={() => trackPhoneClick(primary.label, primary.display)}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-teal"
          >
            <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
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
