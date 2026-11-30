import { Building2, Globe, MapPin } from 'lucide-react';
import { CTABand } from '@/components/ui/CTABand';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { site } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function ServiceAreasPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ];

  const localAreaLabel =
    site.localServiceArea !== 'TBD_LOCAL_AREA'
      ? site.localServiceArea
      : 'Primary local metro & surrounding counties (confirming exact boundary)';

  return (
    <>
      <SEO
        title="Service Areas | Local, Nationwide U.S. & International | 360 Brokers LLC"
        description="360 Brokers LLC provides local biohazard dispatch, nationwide U.S. restoration and brokerage, and international deal execution by request."
        path="/service-areas"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Geographic Coverage"
        title="Local Dispatch."
        italicAccent="Nationwide & International Reach."
        description="Whether you need an IICRC-certified biohazard team on site today or a brokerage partner capable of closing transactions across borders, we mobilize where you need us."
        secondaryCtaLabel="Request a Quote"
        secondaryCtaTo="/request-quote"
      />

      {/* Three Tiers */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-deep">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">1. Local Service Area</h2>
              <p className="mt-2 text-sm font-semibold text-teal-deep">{localAreaLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Rapid 24/7 dispatch for residential and commercial biohazard remediation, trauma
                cleanup, hoarding restoration, and emergency water or sewage response.
              </p>
            </div>

            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-deep">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">
                2. Nationwide (United States)
              </h2>
              <p className="mt-2 text-sm font-semibold text-blue-subtle">All 50 States</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Out-of-area mobilization for large-scale commercial restoration projects, plus
                nationwide brokering for government contracts, real estate, business acquisitions,
                merchandise, and lending connections.
              </p>
            </div>

            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-mist text-blue-subtle">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">
                3. International / Overseas
              </h2>
              <p className="mt-2 text-sm font-semibold text-blue-subtle">By Request</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Cross-border deal brokering, international merchandise and commercial transactions,
                and specialized restoration mobilization coordinated upon request.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <SectionHeader eyebrow="Map & Mobilization" heading="Coverage & Location" />
            <div className="mt-6 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Need Service Outside Our Immediate Local Area?"
        description="Contact us with your city, state, or country—we regularly coordinate out-of-area mobilization and remote cross-border brokerage."
        tone="dark"
      />
    </>
  );
}
