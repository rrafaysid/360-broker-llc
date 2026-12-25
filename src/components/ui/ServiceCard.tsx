import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { FinanceService } from '@/content/services';
import { SiteImage } from './SiteImage';

interface ServiceCardProps {
  service: FinanceService;
  index?: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const numLabel =
    typeof index === 'number' ? `SVC / ${String(index + 1).padStart(2, '0')}` : service.pillar;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal/15 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/50 hover:shadow-[var(--shadow-card-hover)]">
      {/* Teal top-border reveal */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal to-blue-subtle transition-transform duration-300 group-hover:scale-x-100"
      />

      {/* Card visual header */}
      <div className="relative p-3 pb-0">
        <SiteImage
          slot={service.imageSlot}
          src={service.imageSrc}
          alt={service.imageAlt}
          aspectClass="aspect-[16/10]"
          serviceSlug={service.slug}
          zoomOnGroupHover
        />
        <span className="absolute left-6 top-6 z-10 rounded-full border border-white/20 bg-ink-navy/85 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-teal backdrop-blur-xs">
          {numLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-subtle">
            {service.pillar}
          </p>
          <h3 className="mt-1.5 font-serif text-xl font-bold text-ink transition-colors group-hover:text-teal-deep">
            <Link to={`/services/${service.slug}`} className="focus:outline-none">
              <span className="absolute inset-0 z-0" aria-hidden="true" />
              {service.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{service.tagline}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep">
            <span className="relative">
              Learn more
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-teal-deep transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
