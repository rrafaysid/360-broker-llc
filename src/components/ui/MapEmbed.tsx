import { MapPin } from 'lucide-react';
import { site } from '@/config/site';

export function MapEmbed() {
  if (site.mapQuery && site.mapQuery.trim().length > 0) {
    const src = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
    return (
      <div className="overflow-hidden rounded-lg border border-charcoal/15 bg-paper">
        <iframe
          title={`${site.name} Service Area Map`}
          src={src}
          width="100%"
          height="360"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-charcoal/15 bg-paper px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-teal-deep ring-1 ring-charcoal/15">
        <MapPin className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-bold text-ink">
        Nationwide U.S. &amp; International Coverage
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal">
        {site.localServiceArea !== 'TBD_LOCAL_AREA'
          ? `Primary local dispatch in ${site.localServiceArea}, with nationwide U.S. and international mobilization by request.`
          : 'Serving clients across the United States and internationally. Direct office map will appear here once a public street address is published.'}
      </p>
    </div>
  );
}
